import { ensureAdminUser, newId, isoNow } from '../../_utils/db.js';
import { json, requireAuth, readJson, ymdToday } from '../../_utils/http.js';
import { isHtcManager, canHtcRequest, htcZoneOk, allocHtcNumber, mapMovement, htcMovementById, htcResolveNewItem, htcResolveComponent, HTC_ZONE } from '../_utils.js';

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
      // « Matériel dehors » : sorties + dotations ouvertes + bons PC ayant des
      // composants « montés » dehors (un PC 100% stock n'a rien quitté l'Entrepôt).
      clauses.push(`((m.type IN ('exit', 'dotation') AND m.status IN ('issued', 'partial_return'))
        OR (m.type = 'component' AND m.status IN ('issued', 'partial_return')
            AND EXISTS (SELECT 1 FROM htc_component_lines cl WHERE cl.movement_id = m.id AND cl.dest != 'stock')))`);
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
    // { type:'component', componentLines:[{sourceItemId, sourceRef, itemId?|spec?|component?, qty,
    //   dest:'mounted'|'stock', destItemId?, destRef?}], movementDate?, siteId/siteName?, ... }
    // Le composant est un article catalogue (spec → fiche existante ou créée à l'Entrepôt).
    // dest 'mounted' : monté sur un GE destinataire (traçabilité documentaire).
    // dest 'stock'   : la pièce entre en stock Entrepôt (movement_line « fonctionnel »).
    if (String(body?.type || '') === 'component') {
      const compLines = Array.isArray(body?.componentLines) ? body.componentLines : [];
      if (!compLines.length || compLines.length > 30) return json({ error: 'Ajoute 1 à 30 composants.' }, { status: 400 });

      const now = isoNow();
      const refIds = [...new Set(compLines.flatMap((l) => [
        String(l?.sourceItemId || '').trim(), String(l?.destItemId || '').trim()
      ]).filter(Boolean))];
      const itemsRes = refIds.length
        ? await env.DB.prepare(`SELECT id, name, location FROM htc_items WHERE id IN (${refIds.map(() => '?').join(',')})`).bind(...refIds).all()
        : { results: [] };
      const itemById = new Map((itemsRes?.results || []).map((r) => [r.id, r]));

      const clean = [];
      for (const l of compLines) {
        const sourceItemId = String(l?.sourceItemId || '').trim();
        const it = sourceItemId ? itemById.get(sourceItemId) : null;
        if (!it) return json({ error: 'Générateur source introuvable sur une ligne.' }, { status: 400 });
        let comp;
        try {
          comp = await htcResolveComponent(env, { itemId: l?.itemId, spec: l?.spec, component: l?.component, createdBy: String(data.user.id) });
        } catch (e) { return json({ error: e.message }, { status: 400 }); }
        const qty = Math.floor(Number(l?.qty));
        if (!Number.isFinite(qty) || qty < 1 || qty > 10000) return json({ error: 'Quantité composant invalide.' }, { status: 400 });
        const dest = ['mounted', 'stock'].includes(String(l?.dest || '')) ? String(l.dest) : 'mounted';
        let destItem = null;
        if (dest === 'mounted') {
          const dId = String(l?.destItemId || '').trim();
          destItem = dId ? itemById.get(dId) : null;
          if (!destItem) return json({ error: `GE destinataire à préciser pour « ${comp.name} ».` }, { status: 400 });
        }
        if (dest === 'stock' && !comp.itemId) {
          return json({ error: `« ${comp.name} » n'est pas catalogué — passez par le sélecteur structuré pour l'entrer en stock.` }, { status: 400 });
        }
        clean.push({ it, comp, qty, ref: String(l?.sourceRef || '').trim(), dest, destItem, destRef: String(l?.destRef || '').trim() });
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
          `INSERT INTO htc_component_lines (id, movement_id, component, qty, qty_returned, source_item_id, source_item_name, source_ref, created_at,
            item_id, spec, dest, dest_item_id, dest_item_name, dest_ref)
           VALUES (?, ?, ?, ?, 0, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        ).bind(newId(), movId, c.comp.name, c.qty, c.it.id, c.it.name, c.ref, now,
          c.comp.itemId, c.comp.spec, c.dest, c.destItem?.id || '', c.destItem?.name || '', c.destRef).run();
        if (c.dest === 'stock') {
          await env.DB.prepare(
            `INSERT INTO htc_movement_lines (id, movement_id, item_id, item_name, location, qty, qty_returned, item_condition)
             VALUES (?, ?, ?, ?, 'entrepot', ?, 0, 'fonctionnel')`
          ).bind(newId(), movId, c.comp.itemId, c.comp.name, c.qty).run();
        }
      }

      const mov = await htcMovementById(env, movId);
      const cl = await env.DB.prepare('SELECT * FROM htc_component_lines WHERE movement_id = ?').bind(movId).all();
      const ml = await env.DB.prepare('SELECT * FROM htc_movement_lines WHERE movement_id = ?').bind(movId).all();
      return json({ ok: true, movement: mapMovement(mov, ml?.results || [], cl?.results || []) }, { status: 201 });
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
        const chosenLoc = String(l?.location || '').trim();
        const lineLoc = ['entrepot', 'magasin'].includes(chosenLoc) ? chosenLoc : String(it.location || 'entrepot');
        clean.push({ item: it, qty, lineLoc });
        continue;
      }
      // Article créé à la volée : réception d'un matériel jamais catalogué.
      // Anti-doublon STRICT par désignation : un même matériel = une seule fiche,
      // le lieu physique est porté par les lignes de bons (sinon le suivi éclate).
      const ni = l?.newItem || {};
      const location = String(ni.location || '').trim();
      if (!['entrepot', 'magasin'].includes(location)) return json({ error: 'Lieu invalide pour un nouvel article.' }, { status: 400 });
      let resolved;
      try { resolved = await htcResolveNewItem(env, ni); }
      catch (e) { return json({ error: e.message }, { status: 400 }); }
      let it = resolved.existed ? resolved.item : null;
      if (!it) {
        const nid = newId();
        await env.DB.prepare(
          'INSERT INTO htc_items (id, name, category, location, unit, notes, active, created_by, created_at, updated_at, subcategory_id, attrs) VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?, ?)'
        ).bind(
          nid, resolved.name, resolved.category, location, resolved.unit,
          String(ni.notes || '').trim(),
          String(data.user.id), now, now,
          resolved.subcategoryId, JSON.stringify(resolved.attrs)
        ).run();
        it = { id: nid, name: resolved.name, location, unit: resolved.unit };
      }
      // Lieu physique de la ligne = celui choisi pour cette entrée (Magasin par
      // défaut, Entrepôt admis pour le matériel volumineux).
      clean.push({ item: it, qty, lineLoc: location });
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
        'INSERT INTO htc_movement_lines (id, movement_id, item_id, item_name, location, qty, qty_returned) VALUES (?, ?, ?, ?, ?, ?, 0)'
      ).bind(newId(), movId, l.item.id, l.item.name, l.lineLoc || l.item.location, l.qty).run();
    }

    const mov = await htcMovementById(env, movId);
    const ml = await env.DB.prepare('SELECT * FROM htc_movement_lines WHERE movement_id = ?').bind(movId).all();
    return json({ ok: true, movement: mapMovement(mov, ml?.results || []) }, { status: 201 });
  } catch (e) {
    return json({ error: e?.message || 'Erreur serveur.' }, { status: 500 });
  }
}
