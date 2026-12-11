// Génère le delta SQL taxonomie depuis docs/htc-taxonomy.json.
// - INSERT uniquement pour les ids absents de migrations/0040_htc_taxonomy.sql
// - UPDATE sort pour aligner l'ordre d'affichage sur la position dans le JSON
// Usage: node scripts/gen-taxonomy-delta.mjs > migrations/0041_htc_taxonomy_ge_parts.sql
import fs from 'node:fs';

const tax = JSON.parse(fs.readFileSync('docs/htc-taxonomy.json', 'utf8'));
const existingSql = fs.readFileSync('migrations/0040_htc_taxonomy.sql', 'utf8');
const existingIds = new Set([...existingSql.matchAll(/VALUES \('([^']+)'/g)].map((m) => m[1]));

const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
const esc = (s) => s.replace(/'/g, "''");

const out = ["-- Delta taxonomie : composants GE (genere depuis docs/htc-taxonomy.json)", "-- Idempotent : n'insere que les ids absents du seed 0040, aligne les sort."];
let inserted = 0;
const orphans = new Set(existingIds);

const emit = (sql) => out.push(sql);
const insertIfNew = (id, sql, updateSql) => {
  if (existingIds.has(id)) { orphans.delete(id); if (updateSql) emit(updateSql); }
  else { emit(sql); inserted++; }
};

tax.categories.forEach((cat, ci) => {
  const catId = `c_${slug(cat.id)}`;
  insertIfNew(catId,
    `INSERT INTO htc_tax_categories (id,label,sort) VALUES ('${catId}','${esc(cat.label)}',${ci});`,
    `UPDATE htc_tax_categories SET sort=${ci} WHERE id='${catId}';`);
  (cat.subcategories || []).forEach((sub, si) => {
    const subId = `s_${slug(sub.id)}`;
    insertIfNew(subId,
      `INSERT INTO htc_tax_subcategories (id,category_id,label,unit,sort) VALUES ('${subId}','${catId}','${esc(sub.label)}','${esc(sub.unit || 'piece')}',${si});`,
      `UPDATE htc_tax_subcategories SET sort=${si} WHERE id='${subId}';`);
    (sub.fields || []).forEach((f, fi) => {
      const fId = `f_${slug(sub.id)}_${slug(f.label)}`;
      insertIfNew(fId,
        `INSERT INTO htc_tax_fields (id,subcategory_id,label,free,sort) VALUES ('${fId}','${subId}','${esc(f.label)}',${f.free ? 1 : 0},${fi});`,
        `UPDATE htc_tax_fields SET sort=${fi} WHERE id='${fId}';`);
      (f.options || []).forEach((v, oi) => {
        const oId = `o_${slug(sub.id)}_${slug(f.label)}_${slug(v)}`;
        insertIfNew(oId,
          `INSERT INTO htc_tax_options (id,field_id,value,sort) VALUES ('${oId}','${fId}','${esc(v)}',${oi});`,
          `UPDATE htc_tax_options SET sort=${oi} WHERE id='${oId}';`);
      });
    });
  });
});

process.stderr.write(`ids existants dans 0040: ${existingIds.size}\nids orphelins (dans 0040 mais plus dans le JSON): ${[...orphans].join(', ') || 'aucun'}\nnouvelles lignes generees: ${inserted}\n`);
console.log(out.join('\n'));
