import { ensureAdminUser, newId, isoNow } from '../../../_utils/db.js';
import { json, requireAuth, readJson, ymdToday } from '../../../_utils/http.js';
import { isHtcManager, htcZoneOk, allocHtcNumber, htcStockLocationMap, mapRequest, mapMovement, htcMovementById, htcResolveComponent } from '../../_utils.js';

// POST { action: 'issue' | 'reject', rejectReason?, movementDate?, signatureName?, signatureImage?, force? }
// issue  -> crée le BON DE SORTIE (BS-AAAA-NNNN) + lie la demande
// reject -> refuse la demande avec motif
export async function onRequestPost({ request, env, data, params }) {
  try {
    await ensureAdminUser(env);
    if (!requireAuth(data)) return json({ error: 'Non authentifié.' }, { status: 401 });
    if (!isHtcManager(data)) return json({ error: 'Réservé au magasinier.' }, { status: 403 });
    if (!htcZoneOk(data)) return json({ error: 'Zone non couverte.' }, { status: 403 });

    const id = String(params?.id || '');
    const body = await readJson(request);
    const action = String(body?.action || '').trim();

    const req = await env.DB.prepare('SELECT * FROM htc_requests WHERE id = ?').bind(id).first();
    if (!req) return json({ error: 'Demande introuvable.' }, { status: 404 });
    if (req.status !== 'pending') return json({ error: 'Demande déjà traitée.' }, { status: 409 });

    const now = isoNow();

    if (action === 'reject') {
      const reason = String(body?.rejectReason || '').trim();
      if (!reason) return json({ error: 'Motif de refus requis.' }, { status: 400 });
      await env.DB.prepare(
        "UPDATE htc_requests SET status = 'rejected', reject_reason = ?, processed_by = ?, processed_at = ?, updated_at = ? WHERE id = ?"
      ).bind(reason, String(data.user.id), now, now, id).run();
      const row = await env.DB.prepare('SELECT * FROM htc_requests WHERE id = ?').bind(id).first();
      const lr = await env.DB.prepare('SELECT * FROM htc_request_lines WHERE request_id = ?').bind(id).all();
      return json({ ok: true, request: mapRequest(row, lr?.results || []) });
    }

    if (action !== 'issue') return json({ error: 'Action inconnue.' }, { status: 400 });

    // ---- Demande de COMPOSANTS → BON DE PRÉLÈVEMENT (PC-AAAA-NNNN) ----
    if (String(req.request_kind || 'site') === 'component') {
      const compRes = await env.DB.prepare('SELECT * FROM htc_component_lines WHERE request_id = ?').bind(id).all();
      const compLines = compRes?.results || [];
      if (!compLines.length) return json({ error: 'Demande sans composant.' }, { status: 409 });

      // Le magasinier précise par ligne : générateur source (article + réf.) et
      // destination ('mounted' → GE destinataire | 'stock' → stock Entrepôt).
      const sources = body?.sources && typeof body.sources === 'object' ? body.sources : {};
      const lineSrc = new Map();
      for (const cl of compLines) {
        const s = sources[cl.id] || {};
        const itemId = String(s.itemId || '').trim();
        if (!itemId) return json({ error: `Générateur source à préciser pour « ${cl.component} ».` }, { status: 400 });
        const dest = ['mounted', 'stock'].includes(String(s.dest || '')) ? String(s.dest) : 'mounted';
        const destItemId = String(s.destItemId || '').trim();
        if (dest === 'mounted' && !destItemId) {
          return json({ error: `GE destinataire à préciser pour « ${cl.component} ».` }, { status: 400 });
        }
        lineSrc.set(cl.id, { itemId, ref: String(s.ref || '').trim(), dest, destItemId, destRef: String(s.destRef || '').trim() });
      }
      const srcIds = [...new Set([...lineSrc.values()].flatMap((s) => [s.itemId, s.destItemId]).filter(Boolean))];
      const itemsRes = await env.DB.prepare(
        `SELECT id, name FROM htc_items WHERE id IN (${srcIds.map(() => '?').join(',')})`
      ).bind(...srcIds).all();
      const itemById = new Map((itemsRes?.results || []).map((r) => [r.id, r]));
      for (const s of lineSrc.values()) {
        if (!itemById.has(s.itemId)) return json({ error: 'Générateur source introuvable.' }, { status: 400 });
        if (s.dest === 'mounted' && !itemById.has(s.destItemId)) return json({ error: 'GE destinataire introuvable.' }, { status: 400 });
      }

      const signatureName = String(body?.signatureName || '').trim() || String(req.signature_name || '').trim();
      const signatureImage = String(body?.signatureImage || '') || String(req.signature_image || '');
      if (!signatureName && !signatureImage) {
        return json({ error: 'Signature du demandeur requise (dessinée ou nom tapé).' }, { status: 400 });
      }
      const beneficiaryInput = String(body?.beneficiaryName || '').trim();

      const movementDate = String(body?.movementDate || '').trim() || ymdToday();
      const movId = newId();
      const number = await allocHtcNumber(env, 'component');

      await env.DB.prepare(
        `INSERT INTO htc_movements (id, number, type, location, movement_date, site_id, site_name, reason,
          requester_name, requester_role, requested_by_user_id, request_id, swo_number, beneficiary, beneficiary_role,
          signature_name, signature_image, status, created_by, created_at, updated_at)
         VALUES (?, ?, 'component', 'entrepot', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'issued', ?, ?, ?)`
      ).bind(
        movId, number, movementDate,
        String(req.site_id || ''), String(req.site_name || ''),
        String(req.reason || ''),
        String(req.requester_name || ''), String(req.requester_role || ''),
        req.requested_by_user_id ? String(req.requested_by_user_id) : null,
        id, String(req.swo_number || ''),
        (beneficiaryInput || String(req.beneficiary_name || '').trim() || String(req.requester_name || '').trim()), String(req.beneficiary_role || '').trim(),
        signatureName, signatureImage && signatureImage.startsWith('data:image') ? signatureImage.slice(0, 60000) : '',
        String(data.user.id), now, now
      ).run();

      for (const cl of compLines) {
        const s = lineSrc.get(cl.id);
        const it = itemById.get(s.itemId);
        const dIt = s.destItemId ? itemById.get(s.destItemId) : null;
        // Le composant devient un article catalogue (spec de la demande ou
        // rattachement par nom) — nécessaire pour créditer le stock au retour.
        let spec = null;
        try { const p = JSON.parse(cl.spec || 'null'); if (p && p.subcategoryId) spec = p; } catch { spec = null; }
        let comp;
        try {
          comp = await htcResolveComponent(env, { spec, component: cl.component, itemId: cl.item_id, createdBy: String(data.user.id) });
        } catch (e) { return json({ error: e.message }, { status: 400 }); }
        if (s.dest === 'stock' && !comp.itemId) {
          return json({ error: `« ${comp.name} » n'est pas catalogué — entrée en stock impossible.` }, { status: 400 });
        }
        await env.DB.prepare(
          'UPDATE htc_component_lines SET movement_id = ?, source_item_id = ?, source_item_name = ?, source_ref = ?, item_id = ?, dest = ?, dest_item_id = ?, dest_item_name = ?, dest_ref = ? WHERE id = ?'
        ).bind(movId, s.itemId, String(it?.name || ''), s.ref,
          comp.itemId, s.dest, dIt?.id || '', dIt?.name || '', s.destRef, cl.id).run();
        if (s.dest === 'stock') {
          await env.DB.prepare(
            `INSERT INTO htc_movement_lines (id, movement_id, item_id, item_name, location, qty, qty_returned, item_condition)
             VALUES (?, ?, ?, ?, 'entrepot', ?, 0, 'fonctionnel')`
          ).bind(newId(), movId, comp.itemId, comp.name, Number(cl.qty || 0)).run();
        }
      }

      await env.DB.prepare(
        "UPDATE htc_requests SET status = 'issued', exit_movement_id = ?, processed_by = ?, processed_at = ?, updated_at = ? WHERE id = ?"
      ).bind(movId, String(data.user.id), now, now, id).run();

      const mov = await htcMovementById(env, movId);
      const clOut = await env.DB.prepare('SELECT * FROM htc_component_lines WHERE movement_id = ?').bind(movId).all();
      const mlOut = await env.DB.prepare('SELECT * FROM htc_movement_lines WHERE movement_id = ?').bind(movId).all();
      const reqRow = await env.DB.prepare('SELECT * FROM htc_requests WHERE id = ?').bind(id).first();
      return json({
        ok: true,
        movement: mapMovement(mov, mlOut?.results || [], clOut?.results || []),
        request: mapRequest(reqRow, [], clOut?.results || [])
      }, { status: 201 });
    }

    const linesRes = await env.DB.prepare('SELECT * FROM htc_request_lines WHERE request_id = ?').bind(id).all();
    const lines = linesRes?.results || [];
    if (!lines.length) return json({ error: 'Demande sans article.' }, { status: 409 });

    // Contrôle stock par lieu physique : alerte si sortie > dispo (confirmation via force).
    // Les lignes d'une même demande sont agrégées par article+lieu — deux lignes de
    // 5 unités sur un stock de 8 doivent déclencher une pénurie de 10 vs 8.
    // Le magasinier peut choisir le lieu physique de prélèvement ligne par ligne ;
    // sinon on conserve le lieu proposé par la demande, avec Entrepôt par défaut.
    const lineSources = body?.lineSources && typeof body.lineSources === 'object' ? body.lineSources : {};
    const sourceLocation = (l) => {
      const chosen = String(lineSources[l.id] || '').trim();
      if (['entrepot', 'magasin'].includes(chosen)) return chosen;
      return ['entrepot', 'magasin'].includes(String(l.location || '')) ? String(l.location) : 'entrepot';
    };
    const stockByLoc = await htcStockLocationMap(env);
    const needed = new Map();
    for (const l of lines) {
      const loc = sourceLocation(l);
      const key = `${l.item_id}\u001f${loc}`;
      const cur = needed.get(key) || { itemId: l.item_id, itemName: l.item_name, location: loc, requested: 0 };
      cur.requested += Number(l.qty || 0);
      needed.set(key, cur);
    }
    const shortages = [];
    for (const n of needed.values()) {
      const avail = Number(stockByLoc[n.itemId]?.[n.location] || 0);
      if (n.requested > avail) {
        shortages.push({ itemId: n.itemId, itemName: n.itemName, location: n.location, requested: n.requested, available: avail });
      }
    }
    if (shortages.length && !body?.force) {
      return json({ ok: false, shortage: true, shortages, error: 'Stock insuffisant sur certaines lignes.' }, { status: 409 });
    }

    // Signature : celle saisie à la validation (re-signature en présentiel) ou,
    // à défaut, celle capturée à la demande — plus besoin d'appeler le demandeur.
    const signatureName = String(body?.signatureName || '').trim() || String(req.signature_name || '').trim();
    const signatureImage = String(body?.signatureImage || '') || String(req.signature_image || '');
    if (!signatureName && !signatureImage) {
      return json({ error: 'Signature du demandeur requise (dessinée ou nom tapé).' }, { status: 400 });
    }

    const movementDate = String(body?.movementDate || '').trim() || ymdToday();
    const movId = newId();
    const isDotation = String(req.request_kind || 'site') === 'dotation';
    const movType = isDotation ? 'dotation' : 'exit';
    const number = await allocHtcNumber(env, movType);
    const mainLoc = sourceLocation(lines[0]);

    const swoNumber = String(body?.swoNumber || req.swo_number || '').trim();
    const beneficiaryInput = String(body?.beneficiaryName || '').trim();
    const beneficiary = isDotation
      ? String(req.beneficiary_name || '').trim()
      : beneficiaryInput || String(req.requester_name || '').trim();
    const beneficiaryRole = isDotation ? String(req.beneficiary_role || '').trim() : '';

    await env.DB.prepare(
      `INSERT INTO htc_movements (id, number, type, location, movement_date, site_id, site_name, reason,
        requester_name, requester_role, requested_by_user_id, request_id, swo_number, beneficiary, beneficiary_role,
        signature_name, signature_image, status, created_by, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'issued', ?, ?, ?)`
    ).bind(
      movId, number, movType, mainLoc, movementDate,
      String(req.site_id || ''), String(req.site_name || ''),
      String(req.reason || ''),
      String(req.requester_name || ''), String(req.requester_role || ''),
      req.requested_by_user_id ? String(req.requested_by_user_id) : null,
      id, swoNumber, beneficiary, beneficiaryRole,
      signatureName, signatureImage && signatureImage.startsWith('data:image') ? signatureImage.slice(0, 60000) : '',
      String(data.user.id), now, now
    ).run();

    for (const l of lines) {
      const loc = sourceLocation(l);
      await env.DB.prepare(
        'INSERT INTO htc_movement_lines (id, movement_id, item_id, item_name, location, qty, qty_returned) VALUES (?, ?, ?, ?, ?, ?, 0)'
      ).bind(newId(), movId, l.item_id, l.item_name || '', loc, Number(l.qty)).run();
      if (loc !== String(l.location || '')) {
        await env.DB.prepare('UPDATE htc_request_lines SET location = ? WHERE id = ?').bind(loc, l.id).run();
      }
    }

    await env.DB.prepare(
      "UPDATE htc_requests SET status = 'issued', exit_movement_id = ?, processed_by = ?, processed_at = ?, updated_at = ? WHERE id = ?"
    ).bind(movId, String(data.user.id), now, now, id).run();

    const mov = await htcMovementById(env, movId);
    const ml = await env.DB.prepare('SELECT * FROM htc_movement_lines WHERE movement_id = ?').bind(movId).all();
    const reqRow = await env.DB.prepare('SELECT * FROM htc_requests WHERE id = ?').bind(id).first();
    const rl = await env.DB.prepare('SELECT * FROM htc_request_lines WHERE request_id = ?').bind(id).all();

    return json({
      ok: true,
      movement: mapMovement(mov, ml?.results || []),
      request: mapRequest(reqRow, rl?.results || [])
    }, { status: 201 });
  } catch (e) {
    return json({ error: e?.message || 'Erreur serveur.' }, { status: 500 });
  }
}
