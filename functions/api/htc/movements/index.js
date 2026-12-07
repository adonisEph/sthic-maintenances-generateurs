import { ensureAdminUser, newId, isoNow } from '../../_utils/db.js';
import { json, requireAuth, readJson, ymdToday } from '../../_utils/http.js';
import { isHtcManager, canHtcRequest, htcZoneOk, allocHtcNumber, mapMovement, htcMovementById, HTC_ZONE } from '../_utils.js';

export async function onRequestGet({ env, data, request }) {
  try {
    await ensureAdminUser(env);
    if (!requireAuth(data)) return json({ error: 'Non authentifié.' }, { status: 401 });
    if (!canHtcRequest(data)) return json({ error: 'Accès interdit.' }, { status: 403 });
    if (!htcZoneOk(data)) return json({ error: 'Zone non couverte.' }, { status: 403 });

    const url = new URL(request.url);
    const mine = url.searchParams.get('mine') === '1';
    const manager = isHtcManager(data);
    // Hors magasinier : uniquement ?mine=1 → les bons à son nom (demandeur,
    // agent, émetteur) pour consultation et export Excel.
    if (!manager && !mine) return json({ error: 'Réservé au magasinier.' }, { status: 403 });

    const type = String(url.searchParams.get('type') || '').trim();
    const location = String(url.searchParams.get('location') || '').trim();
    const q = String(url.searchParams.get('q') || '').trim().toLowerCase();
    const from = String(url.searchParams.get('from') || '').trim();
    const to = String(url.searchParams.get('to') || '').trim();

    const clauses = ['1=1'];
    const binds = [];

    if (!manager && mine) {
      const u = await env.DB.prepare('SELECT technician_name, email FROM users WHERE id = ?')
        .bind(String(data.user.id)).first();
      const myName = String(u?.technician_name || data.user?.technicianName || data.user?.email || '').trim();
      clauses.push('(m.requested_by_user_id = ? OR m.created_by = ? OR LOWER(m.requester_name) = LOWER(?) OR LOWER(m.agent_name) = LOWER(?) OR LOWER(m.beneficiary) = LOWER(?))');
      binds.push(String(data.user.id), String(data.user.id), myName, myName, myName);
    }
    if (type === 'dehors') {
      // « Matériel dehors » : sorties + dotations ouvertes (non retournées).
      clauses.push("m.type IN ('exit', 'dotation') AND m.status IN ('issued', 'partial_return')");
    } else if (['exit', 'entry', 'return', 'recovery', 'reinstatement', 'client_return', 'dotation', 'component', 'component_return'].includes(type)) { clauses.push('m.type = ?'); binds.push(type); }
    if (['entrepot', 'magasin'].includes(location)) { clauses.push('m.location = ?'); binds.push(location); }
    if (from) { clauses.push('m.movement_date >= ?'); binds.push(from); }
    if (to) { clauses.push('m.movement_date <= ?'); binds.push(to); }
    if (q) {
      clauses.push('(LOWER(m.number) LIKE ? OR LOWER(m.requester_name) LIKE ? OR LOWER(m.site_name) LIKE ? OR LOWER(m.reason) LIKE ?)');
      const like = `%${q}%`;
      binds.push(like, like, like, like);
    }

    const res = await env.DB.prepare(
      `SELECT m.*, rm.number AS return_of_number,
              COALESCE(NULLIF(u.technician_name, ''), u.email, '') AS created_by_name
       FROM htc_movements m
       LEFT JOIN htc_movements rm ON rm.id = m.return_of_movement_id
       LEFT JOIN users u ON u.id = m.created_by
       WHERE ${clauses.join(' AND ')} ORDER BY m.movement_date DESC, m.created_at DESC LIMIT 500`
    ).bind(...binds).all();
    const rows = res?.results || [];

    let linesByMov = {};
    let compByMov = {};
    if (rows.length) {
      const ids = rows.map((r) => r.id);
      const ph = ids.map(() => '?').join(',');
      const lr = await env.DB.prepare(`SELECT * FROM htc_movement_lines WHERE movement_id IN (${ph})`).bind(...ids).all();
      for (const l of lr?.results || []) (linesByMov[l.movement_id] ||= []).push(l);
      const cr = await env.DB.prepare(`SELECT * FROM htc_component_lines WHERE movement_id IN (${ph})`).bind(...ids).all();
      for (const l of cr?.results || []) (compByMov[l.movement_id] ||= []).push(l);
    }

    return json({ ok: true, movements: rows.map((r) => mapMovement(r, linesByMov[r.id], compByMov[r.id])) });
  } catch (e) {
    return json({ error: e?.message || 'Erreur serveur.' }, { status: 500 });
  }
}

// POST — BON D'ENTRÉE direct (réception matériel) : { lines:[{itemId, qty}], movementDate, siteId/siteName?, reason, signatureName/Image }
export async function onRequestPost({ request, env, data }) {
  try {
    await ensureAdminUser(env);
    if (!requireAuth(data)) return json({ error: 'Non authentifié.' }, { status: 401 });
    if (!isHtcManager(data)) return json({ error: 'Réservé au magasinier.' }, { status: 403 });
    if (!htcZoneOk(data)) return json({ error: 'Zone non couverte.' }, { status: 403 });

    const body = await readJson(request);

    // ---- BON DE PRÉLÈVEMENT DE COMPOSANTS (PC-AAAA-NNNN) ----
    // { type:'component', componentLines:[{sourceItemId, sourceRef, component, qty}],
    //   movementDate?, siteId/siteName?, beneficiary?, agentName?, reason?, signatureName/Image }
    // Aucun impact stock : le GE reste une unité, les composants ne sont pas catalogués.
    if (String(body?.type || '') === 'component') {
      const compLines = Array.isArray(body?.componentLines) ? body.componentLines : [];
      if (!compLines.length || compLines.length > 30) return json({ error: 'Ajoute 1 à 30 composants.' }, { status: 400 });

      const now = isoNow();
      const srcIds = [...new Set(compLines.map((l) => String(l?.sourceItemId || '').trim()).filter(Boolean))];
      const itemsRes = srcIds.length
        ? await env.DB.prepare(`SELECT id, name, location FROM htc_items WHERE id IN (${srcIds.map(() => '?').join(',')})`).bind(...srcIds).all()
        : { results: [] };
      const itemById = new Map((itemsRes?.results || []).map((r) => [r.id, r]));

      const clean = [];
      for (const l of compLines) {
        const sourceItemId = String(l?.sourceItemId || '').trim();
        const it = sourceItemId ? itemById.get(sourceItemId) : null;
        if (!it) return json({ error: 'Générateur source introuvable sur une ligne.' }, { status: 400 });
        const component = String(l?.component || '').trim();
        if (!component || component.length > 120) return json({ error: 'Désignation du composant requise (≤120 car.).' }, { status: 400 });
        const qty = Math.floor(Number(l?.qty));
        if (!Number.isFinite(qty) || qty < 1 || qty > 10000) return json({ error: 'Quantité composant invalide.' }, { status: 400 });
        clean.push({ it, component, qty, ref: String(l?.sourceRef || '').trim() });
      }

      const signatureName = String(body?.signatureName || '').trim();
      const signatureImage = String(body?.signatureImage || '');
      if (!signatureName && !signatureImage) {
        return json({ error: 'Signature requise (dessinée ou nom tapé).' }, { status: 400 });
      }

      const movId = newId();
      const number = await allocHtcNumber(env, 'component');
      const mainLoc = String(clean[0].it.location || 'entrepot');

      await env.DB.prepare(
        `INSERT INTO htc_movements (id, number, type, location, movement_date, site_id, site_name, reason,
          requester_name, requester_role, beneficiary, beneficiary_role, agent_name,
          signature_name, signature_image, status, created_by, created_at, updated_at)
         VALUES (?, ?, 'component', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'issued', ?, ?, ?)`
      ).bind(
        movId, number, mainLoc,
        String(body?.movementDate || '').trim() || ymdToday(),
        String(body?.siteId || '').trim(), String(body?.siteName || '').trim(),
        String(body?.reason || '').trim(),
        String(body?.requesterName || data.user.technicianName || data.user.email || '').trim(),
        String(body?.requesterRole || 'warehouse'),
        String(body?.beneficiary || '').trim(), String(body?.beneficiaryRole || '').trim(),
        String(body?.agentName || '').trim(),
        signatureName, signatureImage && signatureImage.startsWith('data:image') ? signatureImage.slice(0, 60000) : '',
        String(data.user.id), now, now
      ).run();

      for (const c of clean) {
        await env.DB.prepare(
          'INSERT INTO htc_component_lines (id, movement_id, component, qty, qty_returned, source_item_id, source_item_name, source_ref, created_at) VALUES (?, ?, ?, ?, 0, ?, ?, ?, ?)'
        ).bind(newId(), movId, c.component, c.qty, c.it.id, c.it.name, c.ref, now).run();
      }

      const mov = await htcMovementById(env, movId);
      const cl = await env.DB.prepare('SELECT * FROM htc_component_lines WHERE movement_id = ?').bind(movId).all();
      return json({ ok: true, movement: mapMovement(mov, [], cl?.results || []) }, { status: 201 });
    }

    const lines = Array.isArray(body?.lines) ? body.lines : [];
    if (!lines.length || lines.length > 50) return json({ error: 'Ajoute 1 à 50 lignes.' }, { status: 400 });

    const ids = lines.map((l) => String(l?.itemId || '').trim()).filter(Boolean);
    const items = new Map();
    if (ids.length) {
      const ph = ids.map(() => '?').join(',');
      const itemsRes = await env.DB.prepare(`SELECT * FROM htc_items WHERE id IN (${ph})`).bind(...ids).all();
      for (const r of itemsRes?.results || []) items.set(r.id, r);
    }

    const now = isoNow();
    const clean = [];
    for (const l of lines) {
      const qty = Math.floor(Number(l?.qty));
      if (!Number.isFinite(qty) || qty < 1 || qty > 10000) return json({ error: 'Quantité invalide.' }, { status: 400 });
      const itemId = String(l?.itemId || '').trim();
      if (itemId) {
        const it = items.get(itemId);
        if (!it) return json({ error: 'Article introuvable.' }, { status: 400 });
        // Politique métier : tout matériel NEUF entre au Magasin (Buffer) — l'Entrepôt
        // est réservé au retour site. Le lieu de la ligne n'est donc pas un choix.
        clean.push({ item: it, qty, lineLoc: 'magasin' });
        continue;
      }
      // Article créé à la volée : réception d'un matériel jamais catalogué.
      // Anti-doublon STRICT : la désignation identifie le matériel, quel que soit
      // le lieu — le stock physique est porté par les lignes de bons, pas par la
      // fiche catalogue. Deux fiches au même nom éclateraient le suivi (la lecture
      // « combien en reste-t-il au total ? » devient impossible).
      const ni = l?.newItem || {};
      const name = String(ni.name || '').trim();
      const location = String(ni.location || '').trim();
      if (!name) return json({ error: 'Désignation requise pour un nouvel article.' }, { status: 400 });
      if (!['entrepot', 'magasin'].includes(location)) return json({ error: 'Lieu invalide pour un nouvel article.' }, { status: 400 });
      let it = await env.DB.prepare('SELECT * FROM htc_items WHERE LOWER(TRIM(name)) = LOWER(?) ORDER BY created_at LIMIT 1').bind(name).first();
      if (!it) {
        const nid = newId();
        await env.DB.prepare(
          'INSERT INTO htc_items (id, name, category, location, unit, notes, active, created_by, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?, ?)'
        ).bind(
          nid, name,
          String(ni.category || 'other').trim() || 'other',
          location,
          String(ni.unit || 'pièce').trim() || 'pièce',
          String(ni.notes || '').trim(),
          String(data.user.id), now, now
        ).run();
        it = { id: nid, name, location, unit: 'pièce' };
      }
      // Politique métier : matériel neuf → Magasin (Buffer), même si la fiche
      // réutilisée déclare l'autre lieu en préférence catalogue.
      clean.push({ item: it, qty, lineLoc: 'magasin' });
    }

    const signatureName = String(body?.signatureName || '').trim();
    const signatureImage = String(body?.signatureImage || '');

    const movId = newId();
    const number = await allocHtcNumber(env, 'entry');
    const mainLoc = String(clean[0].lineLoc || 'entrepot');

    const senderType = ['htc', 'supplier'].includes(String(body?.senderType || '')) ? String(body.senderType) : '';

    await env.DB.prepare(
      `INSERT INTO htc_movements (id, number, type, location, movement_date, site_id, site_name, reason,
        requester_name, requester_role, sender_type, smr_number, beneficiary,
        signature_name, signature_image, status, created_by, created_at, updated_at)
       VALUES (?, ?, 'entry', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'issued', ?, ?, ?)`
    ).bind(
      movId, number, mainLoc,
      String(body?.movementDate || '').trim() || ymdToday(),
      String(body?.siteId || '').trim(), String(body?.siteName || '').trim(),
      String(body?.reason || '').trim(),
      String(body?.supplierName || data.user.technicianName || data.user.email || '').trim(),
      String(body?.requesterRole || 'warehouse'),
      senderType,
      String(body?.smrNumber || '').trim(),
      String(body?.beneficiary || '').trim(),
      signatureName, signatureImage && signatureImage.startsWith('data:image') ? signatureImage.slice(0, 60000) : '',
      String(data.user.id), now, now
    ).run();

    for (const l of clean) {
      await env.DB.prepare(
        "INSERT INTO htc_movement_lines (id, movement_id, item_id, item_name, location, qty, qty_returned, item_condition) VALUES (?, ?, ?, ?, ?, ?, 0, 'neuf')"
      ).bind(newId(), movId, l.item.id, l.item.name, l.lineLoc || 'magasin', l.qty).run();
    }

    const mov = await htcMovementById(env, movId);
    const ml = await env.DB.prepare('SELECT * FROM htc_movement_lines WHERE movement_id = ?').bind(movId).all();
    return json({ ok: true, movement: mapMovement(mov, ml?.results || []) }, { status: 201 });
  } catch (e) {
    return json({ error: e?.message || 'Erreur serveur.' }, { status: 500 });
  }
}
