import { ensureAdminUser, newId, isoNow } from '../_utils/db.js';
import { json, requireAuth, readJson } from '../_utils/http.js';
import { isHtcManager, canHtcRequest, htcZoneOk, htcTaxonomyTree } from './_utils.js';

// GET /api/htc/taxonomy — arbre complet categories > sous-categories > champs > options.
export async function onRequestGet({ request, env, data }) {
  try {
    await ensureAdminUser(env);
    if (!requireAuth(data)) return json({ error: 'Non authentifié.' }, { status: 401 });
    if (!canHtcRequest(data)) return json({ error: 'Accès interdit.' }, { status: 403 });
    if (!htcZoneOk(data)) return json({ error: 'Zone non couverte.' }, { status: 403 });

    const all = new URL(request.url).searchParams.get('all') === '1' && isHtcManager(data);
    return json({ ok: true, categories: await htcTaxonomyTree(env, { includeInactive: all }) });
  } catch (e) {
    return json({ error: e?.message || 'Erreur serveur.' }, { status: 500 });
  }
}

// POST /api/htc/taxonomy — gestion du référentiel.
//   add_option    {fieldId, value}                                   → tous les utilisateurs du module (« + Ajouter »)
//   add_category  {label}                                            → magasinier/admin
//   add_subcategory {categoryId, label, unit, fields:[{label, free, options[]}]}
//   add_field     {subcategoryId, label, options[]}
//   rename        {kind: category|subcategory|field|option, id, label}
//   toggle        {kind, id, active}
export async function onRequestPost({ request, env, data }) {
  try {
    await ensureAdminUser(env);
    if (!requireAuth(data)) return json({ error: 'Non authentifié.' }, { status: 401 });
    if (!htcZoneOk(data)) return json({ error: 'Zone non couverte.' }, { status: 403 });

    const body = await readJson(request);
    const action = String(body?.action || '').trim();
    const manager = isHtcManager(data);
    const now = isoNow();

    const norm = (v) => String(v || '').replace(/\s+/g, ' ').trim();

    if (action === 'add_option') {
      if (!canHtcRequest(data)) return json({ error: 'Accès interdit.' }, { status: 403 });
      const fieldId = String(body?.fieldId || '').trim();
      const value = norm(body?.value);
      if (!fieldId || !value) return json({ error: 'Champ et valeur requis.' }, { status: 400 });
      const field = await env.DB.prepare('SELECT id FROM htc_tax_fields WHERE id = ?').bind(fieldId).first();
      if (!field) return json({ error: 'Champ introuvable.' }, { status: 400 });
      const dup = await env.DB.prepare('SELECT id FROM htc_tax_options WHERE field_id = ? AND LOWER(TRIM(value)) = LOWER(?)').bind(fieldId, value).first();
      if (dup) {
        await env.DB.prepare('UPDATE htc_tax_options SET active = 1 WHERE id = ?').bind(dup.id).run();
        return json({ ok: true, option: { id: dup.id, fieldId, value }, existing: true });
      }
      const max = await env.DB.prepare('SELECT COALESCE(MAX(sort),0) AS m FROM htc_tax_options WHERE field_id = ?').bind(fieldId).first();
      const id = newId();
      await env.DB.prepare('INSERT INTO htc_tax_options (id, field_id, value, sort) VALUES (?, ?, ?, ?)')
        .bind(id, fieldId, value, Number(max?.m || 0) + 1).run();
      return json({ ok: true, option: { id, fieldId, value } }, { status: 201 });
    }

    if (!manager) return json({ error: 'Réservé au magasinier.' }, { status: 403 });

    if (action === 'add_category') {
      const label = norm(body?.label);
      if (!label) return json({ error: 'Libellé requis.' }, { status: 400 });
      const dup = await env.DB.prepare('SELECT id FROM htc_tax_categories WHERE LOWER(TRIM(label)) = LOWER(?)').bind(label).first();
      if (dup) return json({ error: `La catégorie « ${label} » existe déjà.` }, { status: 409 });
      const max = await env.DB.prepare('SELECT COALESCE(MAX(sort),0) AS m FROM htc_tax_categories').first();
      const id = newId();
      await env.DB.prepare('INSERT INTO htc_tax_categories (id, label, sort) VALUES (?, ?, ?)')
        .bind(id, label, Number(max?.m || 0) + 1).run();
      return json({ ok: true, category: { id, label } }, { status: 201 });
    }

    if (action === 'add_subcategory') {
      const categoryId = String(body?.categoryId || '').trim();
      const label = norm(body?.label);
      const unit = norm(body?.unit) || 'pièce';
      if (!categoryId || !label) return json({ error: 'Catégorie et libellé requis.' }, { status: 400 });
      const cat = await env.DB.prepare('SELECT id FROM htc_tax_categories WHERE id = ?').bind(categoryId).first();
      if (!cat) return json({ error: 'Catégorie introuvable.' }, { status: 400 });
      const dup = await env.DB.prepare('SELECT id FROM htc_tax_subcategories WHERE category_id = ? AND LOWER(TRIM(label)) = LOWER(?)').bind(categoryId, label).first();
      if (dup) return json({ error: `La sous-catégorie « ${label} » existe déjà dans cette catégorie.` }, { status: 409 });
      const max = await env.DB.prepare('SELECT COALESCE(MAX(sort),0) AS m FROM htc_tax_subcategories WHERE category_id = ?').bind(categoryId).first();
      const id = newId();
      await env.DB.prepare('INSERT INTO htc_tax_subcategories (id, category_id, label, unit, sort) VALUES (?, ?, ?, ?, ?)')
        .bind(id, categoryId, label, unit, Number(max?.m || 0) + 1).run();
      const fields = [];
      for (const [i, f] of (Array.isArray(body?.fields) ? body.fields : []).entries()) {
        const flabel = norm(f?.label);
        if (!flabel) continue;
        const fid = newId();
        await env.DB.prepare('INSERT INTO htc_tax_fields (id, subcategory_id, label, free, sort) VALUES (?, ?, ?, ?, ?)')
          .bind(fid, id, flabel, f?.free ? 1 : 0, i).run();
        for (const [j, o] of (Array.isArray(f?.options) ? f.options : []).entries()) {
          const val = norm(o);
          if (!val) continue;
          await env.DB.prepare('INSERT INTO htc_tax_options (id, field_id, value, sort) VALUES (?, ?, ?, ?)')
            .bind(newId(), fid, val, j).run();
        }
        fields.push({ id: fid, label: flabel });
      }
      return json({ ok: true, subcategory: { id, categoryId, label, unit, fields } }, { status: 201 });
    }

    if (action === 'add_field') {
      const subcategoryId = String(body?.subcategoryId || '').trim();
      const label = norm(body?.label);
      if (!subcategoryId || !label) return json({ error: 'Sous-catégorie et libellé requis.' }, { status: 400 });
      const sub = await env.DB.prepare('SELECT id FROM htc_tax_subcategories WHERE id = ?').bind(subcategoryId).first();
      if (!sub) return json({ error: 'Sous-catégorie introuvable.' }, { status: 400 });
      const dup = await env.DB.prepare('SELECT id FROM htc_tax_fields WHERE subcategory_id = ? AND LOWER(TRIM(label)) = LOWER(?)').bind(subcategoryId, label).first();
      if (dup) return json({ error: `Le champ « ${label} » existe déjà sur cette sous-catégorie.` }, { status: 409 });
      const max = await env.DB.prepare('SELECT COALESCE(MAX(sort),0) AS m FROM htc_tax_fields WHERE subcategory_id = ?').bind(subcategoryId).first();
      const id = newId();
      await env.DB.prepare('INSERT INTO htc_tax_fields (id, subcategory_id, label, free, sort) VALUES (?, ?, ?, ?, ?)')
        .bind(id, subcategoryId, label, body?.free ? 1 : 0, Number(max?.m || 0) + 1).run();
      for (const [j, o] of (Array.isArray(body?.options) ? body.options : []).entries()) {
        const val = norm(o);
        if (!val) continue;
        await env.DB.prepare('INSERT INTO htc_tax_options (id, field_id, value, sort) VALUES (?, ?, ?, ?)')
          .bind(newId(), id, val, j).run();
      }
      return json({ ok: true, field: { id, subcategoryId, label } }, { status: 201 });
    }

    const TABLES = {
      category: 'htc_tax_categories',
      subcategory: 'htc_tax_subcategories',
      field: 'htc_tax_fields',
      option: 'htc_tax_options'
    };
    const VALUE_COL = { category: 'label', subcategory: 'label', field: 'label', option: 'value' };

    if (action === 'rename' || action === 'toggle') {
      const kind = String(body?.kind || '').trim();
      const id = String(body?.id || '').trim();
      const table = TABLES[kind];
      if (!table || !id) return json({ error: 'kind et id requis.' }, { status: 400 });
      if (action === 'rename') {
        const label = norm(body?.label);
        if (!label) return json({ error: 'Libellé requis.' }, { status: 400 });
        await env.DB.prepare(`UPDATE ${table} SET ${VALUE_COL[kind]} = ? WHERE id = ?`).bind(label, id).run();
      } else {
        await env.DB.prepare(`UPDATE ${table} SET active = ? WHERE id = ?`).bind(body?.active ? 1 : 0, id).run();
      }
      return json({ ok: true });
    }

    return json({ error: `Action inconnue : ${action}` }, { status: 400 });
  } catch (e) {
    return json({ error: e?.message || 'Erreur serveur.' }, { status: 500 });
  }
}
