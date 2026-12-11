import { ensureAdminUser } from '../_utils/db.js';
import { json, requireAuth } from '../_utils/http.js';
import { isHtcManager, htcZoneOk, htcStockLocationMap } from './_utils.js';

// GET /api/htc/stats — indicateurs du tableau de bord HTC (magasinier uniquement).
export async function onRequestGet({ env, data }) {
  try {
    await ensureAdminUser(env);
    if (!requireAuth(data)) return json({ error: 'Non authentifié.' }, { status: 401 });
    if (!isHtcManager(data)) return json({ error: 'Réservé au magasinier.' }, { status: 403 });
    if (!htcZoneOk(data)) return json({ error: 'Zone non couverte.' }, { status: 403 });

    // Demandes en attente de traitement.
    const pend = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM htc_requests WHERE status = 'pending'"
    ).first();

    // Matériel actuellement dehors : sorties/dotations non annulées moins les
    // retours NON annulés rattachés. On ne dépend pas du compteur qty_returned —
    // ainsi une annulation de retour ne laisse pas de matériel fantôme « rentré ».
    const [out, compOut] = await Promise.all([
    env.DB.prepare(
      `SELECT COALESCE(SUM(x.remaining), 0) AS units, COUNT(*) AS vouchers
       FROM (
         SELECT m.id AS id, SUM(l.qty) - COALESCE(r.returned_qty, 0) AS remaining
         FROM htc_movements m
         JOIN htc_movement_lines l ON l.movement_id = m.id
         LEFT JOIN (
           SELECT rm.return_of_movement_id AS exit_id, SUM(rl.qty) AS returned_qty
           FROM htc_movements rm
           JOIN htc_movement_lines rl ON rl.movement_id = rm.id
           WHERE rm.type = 'return' AND rm.status != 'cancelled'
           GROUP BY rm.return_of_movement_id
         ) r ON r.exit_id = m.id
         WHERE m.type IN ('exit', 'dotation') AND m.status != 'cancelled'
         GROUP BY m.id
       ) x
       WHERE x.remaining > 0`
    ).first(),
    // + composants prélevés « montés sur GE » encore dehors (les lignes « stock »
    // n'ont jamais quitté l'Entrepôt ; les retours créditent le stock).
    env.DB.prepare(
      `SELECT COALESCE(SUM(x.remaining), 0) AS units, COUNT(*) AS vouchers
       FROM (
         SELECT m.id AS id, SUM(cl.qty) - COALESCE(r.returned_qty, 0) AS remaining
         FROM htc_movements m
         JOIN htc_component_lines cl ON cl.movement_id = m.id AND cl.dest != 'stock'
         LEFT JOIN (
           SELECT rm.return_of_movement_id AS exit_id, SUM(rl.qty) AS returned_qty
           FROM htc_movements rm
           JOIN htc_component_lines rl ON rl.movement_id = rm.id
           WHERE rm.type = 'component_return' AND rm.status != 'cancelled'
           GROUP BY rm.return_of_movement_id
         ) r ON r.exit_id = m.id
         WHERE m.type = 'component' AND m.status != 'cancelled'
         GROUP BY m.id
       ) x
       WHERE x.remaining > 0`
    ).first()
    ]);

    // Totaux physiques par lieu, calculés directement sur le registre des lignes
    // (entrées/retours/réintégrations/récupérations fonctionnelles − sorties/dotations).
    const stockLocMap = await htcStockLocationMap(env);
    const stockLocations = { entrepot: 0, magasin: 0 };
    for (const cell of Object.values(stockLocMap)) {
      stockLocations.entrepot += Number(cell?.entrepot || 0);
      stockLocations.magasin += Number(cell?.magasin || 0);
    }

    // Ruptures catalogue : stock global à zéro ou négatif. La liste est renvoyée
    // pour qu'un clic sur la carte montre exactement les articles concernés.
    const ruptureRes = await env.DB.prepare(
      `SELECT * FROM (
         SELECT i.id, i.name, i.location, i.unit, COALESCE(s.stock, 0) AS stock
         FROM htc_items i
         LEFT JOIN (
           SELECT l.item_id,
                  SUM(CASE WHEN m.type IN ('entry', 'return', 'reinstatement', 'component', 'component_return') THEN l.qty
                           WHEN m.type = 'recovery' AND l.item_condition = 'fonctionnel' THEN l.qty
                           WHEN m.type IN ('exit', 'dotation') THEN -l.qty ELSE 0 END) AS stock
           FROM htc_movement_lines l
           JOIN htc_movements m ON m.id = l.movement_id
           WHERE m.status != 'cancelled'
           GROUP BY l.item_id
         ) s ON s.item_id = i.id
         WHERE i.active = 1
       )
       WHERE stock <= 0
       ORDER BY name COLLATE NOCASE
       LIMIT 200`
    ).all();
    const ruptureItems = (ruptureRes?.results || []).map((r) => ({
      id: r.id,
      name: r.name,
      location: r.location || 'entrepot',
      unit: r.unit || 'pièce',
      stock: Number(r.stock || 0)
    }));

    // Bons émis ce mois-ci par type (date du mouvement, pas created_at).
    const monthStart = new Date().toISOString().slice(0, 7) + '-01';
    const monthRes = await env.DB.prepare(
      `SELECT m.type AS t, COUNT(*) AS n FROM htc_movements m
       WHERE m.status != 'cancelled' AND m.movement_date >= ? GROUP BY m.type`
    ).bind(monthStart).all();
    const month = { entry: 0, exit: 0, return: 0, recovery: 0 };
    for (const r of monthRes?.results || []) month[r.t] = Number(r.n || 0);

    // Matériel non-fonctionnel documenté en stock « Retour Site » :
    // Σ récupérations non-fonctionnelles − Σ réintégrations − Σ remises client.
    const site = await env.DB.prepare(
      `SELECT COALESCE(SUM(
         CASE WHEN m.type = 'recovery' AND l.item_condition != 'fonctionnel' THEN l.qty
              WHEN m.type IN ('reinstatement', 'client_return') THEN -l.qty ELSE 0 END), 0) AS units
       FROM htc_movement_lines l
       JOIN htc_movements m ON m.id = l.movement_id
       WHERE m.status != 'cancelled'`
    ).first();

    return json({
      ok: true,
      stats: {
        pendingRequests: Number(pend?.n || 0),
        materialOutUnits: Number(out?.units || 0) + Number(compOut?.units || 0),
        openExitVouchers: Number(out?.vouchers || 0) + Number(compOut?.vouchers || 0),
        siteReturnUnits: Number(site?.units || 0),
        stockLocations,
        ruptureCount: ruptureItems.length,
        ruptureItems,
        monthMovements: month
      }
    });
  } catch (e) {
    return json({ error: e?.message || 'Erreur serveur.' }, { status: 500 });
  }
}
