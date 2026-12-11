import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  X, Package, ClipboardList, FileText, Boxes, Plus, Trash2, Check, Ban,
  Printer, RotateCcw, RefreshCw, AlertTriangle, Search, Warehouse, Store, Upload, Download,
  LayoutGrid, List, ChevronDown, FileSpreadsheet, Wrench, Tags
} from 'lucide-react';
import SignaturePad from './SignaturePad';
import { toastAlert as alert } from '../../utils/feedback';
import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

const LOCATION_LABEL = { entrepot: 'Entrepôt', magasin: 'Magasin (Buffer)' };
const DIVERS_SITE_ID = '__DIVERS_SITES__';
const DIVERS_SITE_LABEL = 'DIVERS SITES';
const TYPE_LABEL = { exit: 'Sortie', entry: 'Entrée', return: 'Retour', recovery: 'Récupération', reinstatement: 'Réintégration', client_return: 'Remise client', dotation: 'Dotation', component: 'Prélèvement', component_return: 'Retour prélèv.' };
const TYPE_BON = { exit: 'BON DE SORTIE', entry: "BON D'ENTRÉE", return: 'BON DE RETOUR', recovery: 'BON DE RÉCUPÉRATION', reinstatement: 'BON DE RÉINTÉGRATION', client_return: 'BON DE REMISE CLIENT', dotation: 'FICHE DE DOTATION', component: 'BON DE PRÉLÈVEMENT DE COMPOSANTS', component_return: 'BON DE RETOUR DE COMPOSANTS' };
const CONDITION_LABEL = { fonctionnel: 'Fonctionnel', defectueux: 'Défectueux', a_reparer: 'À réparer', hs: 'HS' };
const STATUS_LABEL = {
  pending: 'En attente', issued: 'Traitée', rejected: 'Refusée', cancelled: 'Annulée',
  partial_return: 'Retour partiel', returned: 'Retournée'
};
const STATUS_CLS = {
  pending: 'bg-amber-100 text-amber-900 border-amber-200',
  issued: 'bg-emerald-100 text-emerald-900 border-emerald-200',
  rejected: 'bg-rose-100 text-rose-900 border-rose-200',
  cancelled: 'bg-gray-100 text-gray-600 border-gray-200',
  partial_return: 'bg-amber-100 text-amber-900 border-amber-200',
  returned: 'bg-emerald-100 text-emerald-900 border-emerald-200'
};
const REQUESTER_ROLE_LABEL = {
  field_supervisor: 'Field Supervisor', technician: 'Technicien',
  htc_supervisor: 'Superviseur Zonal HTC', htc_logistician: 'Logisticien HTC',
  resp_ingenierie: 'Responsable Ingénierie', service_ingenierie: 'Service Ingénierie',
  resp_projets: 'Responsable Projets', directeur_operations: 'Directeur des Opérations',
  directeur_performance: 'Directeur Performance',
  supplier_agent: 'Agent fournisseur', manager: 'Manager', warehouse: 'Magasinier', admin: 'Admin'
};

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtDate = (v) => {
  if (!v) return '—';
  const d = new Date(String(v).length === 10 ? `${v}T00:00:00` : v);
  return Number.isNaN(d.getTime()) ? String(v) : d.toLocaleDateString('fr-FR');
};

const BON_CSS = `
  *{box-sizing:border-box}
  body{font-family:'Segoe UI',Arial,sans-serif;color:#0f172a;padding:0;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  .sheet{break-inside:avoid-page;page-break-inside:avoid}
  .top{display:flex;align-items:center;gap:14px;border:2.5px solid #1e3a5f;padding:8px 12px}
  .top img{height:104px;width:auto}
  .top .t{flex:1;text-align:center}
  .top .t .doc{font-size:19px;font-weight:800;color:#1e3a5f;letter-spacing:.3px}
  .top .t .sub{font-size:10.5px;color:#64748b;margin-top:2px}
  .num{text-align:right}
  .num .n{font-size:16px;font-weight:800;color:#b45309;font-family:Consolas,monospace}
  .num .d{font-size:10.5px;color:#64748b}
  .meta{display:grid;grid-template-columns:repeat(4,1fr);border:1.2px solid #475569;margin-top:14px}
  .meta>div{padding:6px 9px;border-right:1px solid #94a3b8}
  .meta>div:last-child{border-right:none}
  .meta .l{font-size:8.5px;font-weight:700;letter-spacing:.4px;text-transform:uppercase;color:#64748b}
  .meta .v{font-size:11.5px;font-weight:700;margin-top:2px}
  table{width:100%;border-collapse:collapse;margin-top:14px;border:1.2px solid #475569}
  th{font-size:9px;text-transform:uppercase;letter-spacing:.6px;color:#1e293b;background:#eef2f7;text-align:center;padding:6px 9px;border-bottom:1.2px solid #475569}
  th.d{text-align:left}
  td{padding:6px 9px;font-size:11px;border-bottom:1px solid #e2e8f0;vertical-align:top}
  td.c{text-align:center}
  td.desig{text-align:justify;text-justify:inter-word}
  .reason{margin-top:12px;font-size:10.5px}
  .reason b{color:#1e293b}
  .sign{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;margin-top:26px}
  .sign .b{border-top:1.2px solid #475569;padding-top:6px;font-size:9px;color:#475569;text-align:center;min-height:70px}
  .sign .b .signame{font-family:'Segoe Script','Brush Script MT',cursive;font-size:14px;color:#0f172a;margin-bottom:3px;min-height:18px}
  .sign .b .signer{font-size:8px;color:#64748b;margin-top:3px}
  .foot{margin-top:14px;font-size:8.5px;color:#94a3b8;text-align:center}
  tr{break-inside:avoid;page-break-inside:avoid}
  .meta,.sign,.foot{break-inside:avoid;page-break-inside:avoid}
  .cut{margin-top:4mm;padding-top:1.5mm;border-top:1.6px dashed #94a3b8;display:flex;align-items:center;justify-content:space-between;color:#94a3b8;break-inside:avoid}
  .cut .cis{font-size:15px;letter-spacing:2px}
  .cut .lbl{font-size:8px;letter-spacing:.8px;text-transform:uppercase}
`;

// Corps du bon — mutualisé impression / PDF « scan » (reconstruit à la volée, rien en base).
function bonInnerHtml(mv) {
  const typeLabel = TYPE_BON[mv.type] || 'BON';
  // Colonnes normalisées par type de bon (cahier des charges) :
  //   BE : Date, Désignation, Quantité, Client/Fournisseur, N°SMR, Bénéficiaire
  //   BS : Date, Désignation, Quantité, Demandeur, N°SWO, Destination
  //   BR : Date, Désignation, Quantité, Agent, N°BS, Provenance
  //   RC : Date, Désignation, Quantité, Condition, Site, Ramené par
  const senderLabel = mv.senderType === 'htc' ? 'Client HTC' : mv.senderType === 'supplier' ? 'Fournisseur' : '';
  const senderFull = [senderLabel, mv.requesterName].filter(Boolean).join(' · ') || '—';
  const HEADS = {
    entry: ['Date', 'Désignation', 'Quantité', 'Client / Fournisseur', 'N° SMR', 'Bénéficiaire'],
    exit: ['Date', 'Désignation', 'Quantité', 'Demandeur', 'N° SWO', 'Destination'],
    return: ['Date', 'Désignation', 'Quantité', 'Agent', 'N° BS', 'Provenance'],
    recovery: ['Date', 'Désignation', 'Quantité', 'Condition', 'Site', 'Ramené par'],
    reinstatement: ['Date', 'Désignation', 'Quantité', 'État d’origine', 'Réparé par', 'Destination'],
    client_return: ['Date', 'Désignation', 'Quantité', 'État', 'Remis par', 'Bénéficiaire'],
    dotation: ['Date', 'Désignation', 'Quantité', 'Agent doté', 'Fonction', 'N° SWO'],
    component: ['Date', 'Composant', 'Quantité', 'GE source', 'Réf. GE', 'Destination'],
    component_return: ['Date', 'Composant', 'Quantité', 'GE source', 'N° PC', 'Provenance']
  };
  const heads = HEADS[mv.type] || ['Date', 'Désignation', 'Quantité', 'Lieu', '', ''];
  const cells = (l) => {
    // Lignes composants : désignation = composant, traçabilité = GE source +
    // destination de la pièce (GE destinataire ou stock Entrepôt).
    if (mv.type === 'component' || mv.type === 'component_return') {
      const base = `<td class="c">${esc(fmtDate(mv.movementDate))}</td><td class="desig">${esc(l.component)}</td><td class="c">${l.qty}</td>`;
      if (mv.type === 'component') {
        const destTxt = l.dest === 'stock' ? 'Stock Entrepôt'
          : l.dest === 'mounted' ? `GE ${l.destItemName || '—'}${l.destRef ? ` · ${l.destRef}` : ''}`
          : (mv.beneficiary || mv.requesterName || '—');
        return `${base}<td class="c">${esc(l.sourceItemName || '—')}</td><td class="c">${esc(l.sourceRef || '—')}</td><td class="c">${esc(destTxt)}</td>`;
      }
      return `${base}<td class="c">${esc(l.sourceItemName || '—')}</td><td class="c">${esc(mv.returnOfNumber || '—')}</td><td class="c">${esc(mv.provenance || mv.siteName || '—')}</td>`;
    }
    const base = `<td class="c">${esc(fmtDate(mv.movementDate))}</td><td class="desig">${esc(l.itemName)}</td><td class="c">${l.qty}</td>`;
    if (mv.type === 'entry') return `${base}<td class="c">${esc(senderFull)}</td><td class="c">${esc(mv.smrNumber || '—')}</td><td class="c">${esc(mv.beneficiary || 'Magasin STHIC')}</td>`;
    if (mv.type === 'exit') return `${base}<td class="c">${esc(mv.requesterName || '—')}</td><td class="c">${esc(mv.swoNumber || '—')}</td><td class="c">${esc(mv.siteName || '—')}</td>`;
    if (mv.type === 'dotation') return `${base}<td class="c">${esc(mv.beneficiary || '—')}</td><td class="c">${esc(REQUESTER_ROLE_LABEL[mv.beneficiaryRole] || mv.beneficiaryRole || '—')}</td><td class="c">${esc(mv.swoNumber || '—')}</td>`;
    if (mv.type === 'return') return `${base}<td class="c">${esc(mv.agentName || mv.requesterName || '—')}</td><td class="c">${esc(mv.returnOfNumber || '—')}</td><td class="c">${esc(mv.provenance || mv.siteName || '—')}</td>`;
    if (mv.type === 'recovery') return `${base}<td class="c">${esc(CONDITION_LABEL[l.condition] || 'Fonctionnel')}</td><td class="c">${esc(mv.siteName || '—')}</td><td class="c">${esc(mv.agentName || mv.requesterName || '—')}</td>`;
    if (mv.type === 'reinstatement') return `${base}<td class="c">${esc(CONDITION_LABEL[l.condition] || '—')}</td><td class="c">${esc(mv.agentName || '—')}</td><td class="c">Stock disponible</td>`;
    if (mv.type === 'client_return') return `${base}<td class="c">${esc(CONDITION_LABEL[l.condition] || '—')}</td><td class="c">${esc(mv.agentName || '—')}</td><td class="c">${esc(mv.beneficiary || 'Client HTC')}</td>`;
    return `${base}<td class="c">${esc(LOCATION_LABEL[l.location] || l.location || '—')}</td><td class="c" colspan="2"></td>`;
  };
  const isComp = mv.type === 'component' || mv.type === 'component_return';
  const rows = (isComp ? (mv.componentLines || []) : (mv.lines || [])).map((l) => `<tr>${cells(l)}</tr>`).join('');
  const whoLabel = mv.type === 'entry' ? 'Expéditeur' : mv.type === 'return' ? 'Agent' : mv.type === 'recovery' ? 'Ramené par' : mv.type === 'reinstatement' ? 'Réparé par' : mv.type === 'client_return' ? 'Remis par' : mv.type === 'dotation' ? 'Doté par' : mv.type === 'component' ? 'Prélevé par' : mv.type === 'component_return' ? 'Retourné par' : 'Demandeur';
  const whoVal = mv.type === 'entry' ? senderFull : (mv.agentName || mv.requesterName || '—');
  const destLabel = mv.type === 'recovery' ? 'Site de récupération' : mv.type === 'return' ? 'Provenance' : mv.type === 'client_return' ? 'Bénéficiaire' : mv.type === 'dotation' ? 'Agent doté' : mv.type === 'component' ? 'Receveur / Destination' : mv.type === 'component_return' ? 'Retour de' : 'Destination';
  const destVal = mv.type === 'reinstatement' ? `Stock disponible — ${LOCATION_LABEL[mv.location] || mv.location || 'Entrepôt'}` : mv.type === 'client_return' ? (mv.beneficiary || 'Client HTC') : mv.type === 'dotation' ? [mv.beneficiary || '—', REQUESTER_ROLE_LABEL[mv.beneficiaryRole] || mv.beneficiaryRole || ''].filter(Boolean).join(' · ') : mv.type === 'component' ? [mv.beneficiary || mv.requesterName || '—', mv.siteName || ''].filter(Boolean).join(' → ') : mv.type === 'component_return' ? (mv.returnOfNumber || '—') : (mv.provenance || mv.siteName || '—');
  const roleVal = REQUESTER_ROLE_LABEL[mv.requesterRole] || mv.requesterRole || '—';
  // BE : pas de carte « Lieu » — la provenance est l'expéditeur, le bénéficiaire le Magasin STHIC.
  // RI / RM : la quarantaine vit à l'Entrepôt — carte « Lieu » figée « Entrepôt (Retour Site) ».
  const metaCells = mv.type === 'entry'
    ? [['Expéditeur', senderFull], ['Fonction', roleVal], ['Bénéficiaire', mv.beneficiary || 'Magasin STHIC']]
    : mv.type === 'reinstatement'
      ? [['Origine', 'Entrepôt (Retour Site)'], [whoLabel, whoVal], ['Fonction', roleVal], [destLabel, destVal]]
      : mv.type === 'client_return'
        ? [['Lieu', 'Entrepôt (Retour Site)'], [whoLabel, whoVal], ['Fonction', roleVal], [destLabel, destVal]]
        : [['Lieu', LOCATION_LABEL[mv.location] || mv.location || '—'], [whoLabel, whoVal], ['Fonction', roleVal], [destLabel, destVal]];
  const sig = mv.signatureImage
    ? `<img src="${mv.signatureImage}" alt="signature" style="max-height:52px;max-width:180px"/>`
    : (mv.signatureName ? `<div class="signame">${esc(mv.signatureName)}</div>` : '—');
  const firstSigLabel = mv.type === 'recovery' ? 'de qui ramène' : mv.type === 'return' ? 'de l\u2019agent' : mv.type === 'entry' ? 'du réceptionnaire' : mv.type === 'reinstatement' ? 'du réparateur' : mv.type === 'client_return' ? 'de l\u2019agent remiseur' : 'du demandeur';
  const beneficiaryVal = mv.type === 'entry' ? (mv.beneficiary || 'Magasin STHIC')
    : (mv.type === 'return' || mv.type === 'component_return' || mv.type === 'recovery') ? 'Magasin STHIC'
    : mv.type === 'reinstatement' ? 'Stock STHIC'
    : mv.type === 'client_return' ? (mv.beneficiary || 'Client HTC')
    : (mv.beneficiary || mv.requesterName || '—');
  const beneficiaryLabel = mv.type === 'dotation' ? 'de l\u2019agent bénéficiaire' : mv.type === 'client_return' ? 'du bénéficiaire HTC' : 'du bénéficiaire';
  return `
  <div class="top">
    <img src="${location.origin}/Logo_sthic.png" alt="STHIC"/>
    <div class="t"><div class="doc">${esc(typeLabel)} — MATÉRIEL HTC</div><div class="sub">STHIC · Magasin &amp; Stocks HTC</div></div>
    <div class="num"><div class="n">${esc(mv.number)}</div><div class="d">Date : ${esc(fmtDate(mv.movementDate))}</div></div>
  </div>
  <div class="meta" style="grid-template-columns:repeat(${metaCells.length},1fr)">
    ${metaCells.map(([l, v]) => `<div><div class="l">${l}</div><div class="v">${esc(v)}</div></div>`).join('')}
  </div>
  <table>
    <thead><tr>${heads.map((h, i) => `<th${i === 1 ? ' class="d"' : ''}>${h}</th>`).join('')}</tr></thead>
    <tbody>${rows}</tbody>
  </table>
  ${mv.reason ? `<div class="reason"><b>Motif :</b> ${esc(mv.reason)}</div>` : ''}
  ${mv.returnOfNumber ? `<div class="reason"><b>Retour de :</b> ${esc(mv.returnOfNumber)}</div>` : ''}
  <div class="sign">
    <div class="b">${sig}Signature ${firstSigLabel}</div>
    <div class="b"><div class="signame">&nbsp;</div>Signature ${beneficiaryLabel}<div class="signer">Nom : ${esc(beneficiaryVal)}</div></div>
    <div class="b"><div class="signame">&nbsp;</div>Signature du magasinier<div class="signer">Nom : ${esc(mv.createdByName || '—')}</div></div>
  </div>
  <div class="foot">Document généré le ${esc(new Date().toLocaleDateString('fr-FR'))} · STHIC — Gestion Maintenance &amp; Vidanges</div>
  <div class="cut"><span class="cis">&#9986;</span><span class="lbl">Zone de découpe</span><span class="cis">&#9986;</span></div>`;
}

function printBon(mv) {
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(mv.number)}</title><style>@page{size:A4;margin:9mm}\n${BON_CSS}</style></head><body><div class="sheet">${bonInnerHtml(mv)}</div></body></html>`;
  const iframe = document.createElement('iframe');
  iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
  document.body.appendChild(iframe);
  iframe.contentDocument.open();
  iframe.contentDocument.write(html);
  iframe.contentDocument.close();
  setTimeout(() => { try { iframe.contentWindow.print(); } finally { setTimeout(() => iframe.remove(), 800); } }, 250);
}

// PDF « scan » reconstruit à la volée — rien stocké en base. La page fait la
// hauteur exacte du document : elle s'arrête à la zone de découpe (format reçu).
async function bonPdf(mv) {
  // Même pipeline de rendu que l'impression : iframe hors-écran à largeur fixe,
  // donc la mise en page est strictement identique au bon imprimé.
  const iframe = document.createElement('iframe');
  iframe.style.cssText = 'position:fixed;left:-10000px;top:0;width:740px;height:1200px;border:0;visibility:hidden';
  document.body.appendChild(iframe);
  try {
    iframe.contentDocument.open();
    iframe.contentDocument.write(
      `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BON_CSS}\n.sheet{width:740px;overflow:hidden}</style></head><body><div class="sheet">${bonInnerHtml(mv)}</div></body></html>`);
    iframe.contentDocument.close();
    const idoc = iframe.contentDocument;
    await Promise.all([...idoc.images].map((img) => (img.complete
      ? Promise.resolve() : new Promise((res) => { img.onload = res; img.onerror = res; }))));
    const sheet = idoc.querySelector('.sheet');
    const canvas = await html2canvas(sheet, {
      scale: 2, backgroundColor: '#ffffff', useCORS: true, logging: false,
      windowWidth: 740, width: sheet.offsetWidth,
    });
    // Recadrage : le canvas s'arrête juste sous la zone de découpe.
    const sheetRect = sheet.getBoundingClientRect();
    const cut = idoc.querySelector('.cut');
    const cutBottom = cut ? cut.getBoundingClientRect().bottom - sheetRect.top : sheetRect.height;
    const cropPx = Math.min(canvas.height, Math.round(cutBottom * (canvas.height / sheetRect.height)));
    const out = document.createElement('canvas');
    out.width = canvas.width; out.height = cropPx;
    out.getContext('2d').drawImage(canvas, 0, 0, canvas.width, cropPx, 0, 0, canvas.width, cropPx);
    const wMm = 192; // 210mm − 2×9mm de marges
    const hMm = (out.height / out.width) * wMm;
    const hPage = hMm + 18;
    // Le bon est plus large que haut (format « moitié de page » ~210×130mm) :
    // paysage pour les bons courts — jsPDF réordonne sinon les dimensions en
    // portrait et l'image de 192mm déborde de la page de 131mm.
    const pdf = new jsPDF({ orientation: hPage >= 210 ? 'portrait' : 'landscape', unit: 'mm', format: [210, hPage] });
    pdf.addImage(out.toDataURL('image/jpeg', 0.92), 'JPEG', 9, 9, wMm, hMm);
    const blob = pdf.output('blob');
    // Aperçu d'abord : le PDF s'ouvre dans la visionneuse du navigateur
    // (nouvel onglet) — le partage mail/WhatsApp se fait depuis la visionneuse.
    const url = URL.createObjectURL(blob);
    const win = window.open(url, '_blank');
    if (win) { setTimeout(() => URL.revokeObjectURL(url), 120000); return; }
    URL.revokeObjectURL(url);
    const file = new File([blob], `${mv.number}.pdf`, { type: 'application/pdf' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: mv.number }); return; } catch { /* annulé → téléchargement */ }
    }
    pdf.save(`${mv.number}.pdf`);
  } finally {
    iframe.remove();
  }
}

// ---------- Lignes composants GE (sélecteur structuré — le composant est un article catalogue) ----------
const compBlankSpec = () => ({ spec: { catId: '', subId: '', attrs: {} }, qty: 1 });
const ComponentLinesEditor = ({ lines, setLines, disabled, inputCls, taxonomy, items, onAddOption }) => {
  const addLine = () => setLines([...lines, compBlankSpec()]);
  const setLine = (i, patch) => setLines(lines.map((l, idx) => (idx === i ? { ...l, ...patch } : l)));
  const removeLine = (i) => setLines(lines.filter((_, idx) => idx !== i));
  return (
    <div className="space-y-2">
      {lines.map((l, i) => (
        <div key={i} className="border border-gray-200 rounded-lg p-2.5 bg-gray-50/60">
          <ItemSpecPicker taxonomy={taxonomy} items={items} onAddOption={onAddOption} disabled={disabled} inputCls={inputCls}
            value={l.spec} onChange={(spec) => setLine(i, { spec })} />
          <div className="flex items-center gap-2 mt-2 justify-end">
            <span className="text-[10px] font-bold uppercase tracking-wide text-gray-400">Qté</span>
            <input type="number" min="1" className={`${inputCls} w-24 text-center`} value={l.qty} onChange={(e) => setLine(i, { qty: e.target.value })} disabled={disabled} />
            <button type="button" className="text-gray-400 hover:text-rose-500 font-bold text-lg disabled:opacity-40" onClick={() => removeLine(i)} disabled={disabled || lines.length <= 1}>×</button>
          </div>
        </div>
      ))}
      <button type="button" onClick={addLine} disabled={disabled} className="text-xs font-semibold text-indigo-700 hover:text-indigo-900 disabled:opacity-40">+ Ajouter un composant</button>
    </div>
  );
};

// ---------- Lignes multi-articles (demande / entrée) ----------
const LinesEditor = ({ items, lines, setLines, disabled }) => {
  const addLine = () => setLines([...lines, { itemId: '', qty: 1 }]);
  const setLine = (i, patch) => setLines(lines.map((l, idx) => (idx === i ? { ...l, ...patch } : l)));
  const rmLine = (i) => setLines(lines.filter((_, idx) => idx !== i));
  return (
    <div>
      {lines.map((l, i) => (
        <div key={i} className="flex flex-col sm:flex-row gap-2 mb-2 sm:items-center">
          <div className="w-full sm:flex-1 sm:min-w-0">
            <ComboSelect
              className="w-full border border-gray-300 rounded-lg px-2 py-2 text-sm bg-white disabled:opacity-60"
              value={l.itemId}
              disabled={disabled}
              onChange={(v) => setLine(i, { itemId: v })}
              placeholder="— Choisir un article —"
              options={items.map((it) => ({
                id: String(it.id),
                label: it.name,
                sub: `${LOCATION_LABEL[it.location] || it.location}${it.stock != null ? ` · stock ${it.stock}` : ''}`
              }))}
            />
          </div>
          <div className="flex gap-2 items-center">
            <span className="sm:hidden text-[11px] font-bold uppercase tracking-wide text-gray-500">Qté</span>
            <input
              type="number" min="1" max="10000" value={l.qty} disabled={disabled}
              onChange={(e) => setLine(i, { qty: e.target.value })}
              className="w-20 border border-gray-300 rounded-lg px-2 py-2 text-sm text-center"
            />
            <button type="button" onClick={() => rmLine(i)} disabled={disabled || lines.length <= 1}
              className="p-2 text-gray-400 hover:text-rose-600 disabled:opacity-40">
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      ))}
      <button type="button" onClick={addLine} disabled={disabled}
        className="text-sm text-indigo-700 font-semibold hover:underline inline-flex items-center gap-1 disabled:opacity-40">
        <Plus size={14} /> Ajouter un article
      </button>
    </div>
  );
};

// ---------- Lignes bon de récupération (article existant OU à la volée + condition) ----------
const RecoveryLinesEditor = ({ items, lines, setLines, disabled, inputCls, initial = false, taxonomy, onAddOption }) => {
  const blank = { mode: 'existing', itemId: '', qty: 1, condition: 'fonctionnel', location: 'entrepot', spec: { catId: '', subId: '', attrs: {} }, newLocation: 'entrepot' };
  const addLine = () => setLines([...lines, { ...blank }]);
  const setLine = (i, patch) => setLines(lines.map((l, idx) => (idx === i ? { ...l, ...patch } : l)));
  const rmLine = (i) => setLines(lines.filter((_, idx) => idx !== i));
  const sub = 'block text-[10px] font-bold uppercase tracking-wide text-gray-400 mb-0.5';
  return (
    <div className="space-y-2">
      {lines.map((l, i) => (
        <div key={i} className="border border-gray-200 rounded-lg p-2.5 bg-gray-50/60">
          <div className="flex items-center gap-2 mb-2">
            <div className="inline-flex rounded-md border border-gray-300 overflow-hidden text-[11px] font-semibold">
              <button type="button" disabled={disabled} onClick={() => setLine(i, { mode: 'existing' })}
                className={`px-2.5 py-1 ${l.mode !== 'new' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-500'}`}>Article existant</button>
              <button type="button" disabled={disabled} onClick={() => setLine(i, { mode: 'new' })}
                className={`px-2.5 py-1 ${l.mode === 'new' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-500'}`}>Nouvel article</button>
            </div>
            <button type="button" onClick={() => rmLine(i)} disabled={disabled || lines.length <= 1}
              className="ml-auto p-1.5 text-gray-400 hover:text-rose-600 disabled:opacity-40">
              <Trash2 size={15} />
            </button>
          </div>
          {l.mode === 'new' ? (
            <div className="mb-2">
              <ItemSpecPicker taxonomy={taxonomy} items={items} onAddOption={onAddOption} disabled={disabled} inputCls={inputCls}
                value={l.spec} onChange={(v) => setLine(i, { spec: v })} />
              <div className="grid sm:grid-cols-[9.5rem_1fr] gap-2 mt-2">
                <div>
                  <label className={sub}>Lieu</label>
                  <select className={inputCls} value={!initial || l.condition !== 'fonctionnel' ? 'entrepot' : l.newLocation}
                    disabled={disabled || !initial || l.condition !== 'fonctionnel'}
                    onChange={(e) => setLine(i, { newLocation: e.target.value })}>
                    <option value="entrepot">Entrepôt</option>
                    <option value="magasin">Magasin (Buffer)</option>
                  </select>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid sm:grid-cols-[1fr_9.5rem] gap-2 mb-2">
              <div>
                <label className={sub}>Article</label>
                <ComboSelect className={inputCls} value={l.itemId} disabled={disabled}
                  onChange={(v) => { const it = items.find((x) => String(x.id) === String(v)); setLine(i, { itemId: v, location: it?.location || l.location || 'entrepot' }); }} placeholder="— Choisir un article —"
                  options={items.map((it) => ({ id: String(it.id), label: it.name, sub: LOCATION_LABEL[it.location] || it.location }))} />
              </div>
              <div>
                <label className={sub}>Lieu d'entrée</label>
                <select className={inputCls} value={!initial || l.condition !== 'fonctionnel' ? 'entrepot' : (l.location || 'entrepot')}
                  disabled={disabled || !initial || l.condition !== 'fonctionnel'}
                  onChange={(e) => setLine(i, { location: e.target.value })}>
                  <option value="entrepot">Entrepôt</option>
                  <option value="magasin">Magasin (Buffer)</option>
                </select>
                {!initial && <div className="text-[10px] text-gray-400 mt-0.5">Tout retour de site va à l'Entrepôt</div>}
              </div>
            </div>
          )}
          <div className="grid grid-cols-[6rem_1fr] gap-2">
            <div>
              <label className={sub}>Quantité</label>
              <input type="number" min="1" max="10000" className={`${inputCls} text-center`} value={l.qty} disabled={disabled} onChange={(e) => setLine(i, { qty: e.target.value })} />
            </div>
            <div>
              <label className={sub}>Condition</label>
              <select className={inputCls} value={l.condition} disabled={disabled} onChange={(e) => setLine(i, { condition: e.target.value })}>
                {Object.entries(CONDITION_LABEL).map(([v, lab]) => <option key={v} value={v}>{lab}</option>)}
              </select>
              {l.condition !== 'fonctionnel' && (
                <div className="text-[10px] font-semibold text-stone-500 mt-1">→ stocké à l'Entrepôt (Retour Site)</div>
              )}
              {l.condition === 'fonctionnel' && !initial && (
                <div className="text-[10px] font-semibold text-stone-500 mt-1">→ Entrepôt — seconde main distribuable</div>
              )}
            </div>
          </div>
        </div>
      ))}
      <button type="button" onClick={addLine} disabled={disabled}
        className="text-sm text-indigo-700 font-semibold hover:underline inline-flex items-center gap-1 disabled:opacity-40">
        <Plus size={14} /> Ajouter une ligne
      </button>
    </div>
  );
};

// ---------- Lignes bon d'entrée (article existant OU créé à la volée dans le bon) ----------
const EntryLinesEditor = ({ items, lines, setLines, disabled, inputCls, taxonomy, onAddOption }) => {
  const blank = { mode: 'existing', itemId: '', qty: 1, location: 'magasin', spec: { catId: '', subId: '', attrs: {} }, newLocation: 'magasin' };
  const addLine = () => setLines([...lines, { ...blank }]);
  const setLine = (i, patch) => setLines(lines.map((l, idx) => (idx === i ? { ...l, ...patch } : l)));
  const rmLine = (i) => setLines(lines.filter((_, idx) => idx !== i));
  const sub = 'block text-[10px] font-bold uppercase tracking-wide text-gray-400 mb-0.5';
  return (
    <div className="space-y-2">
      {lines.map((l, i) => (
        <div key={i} className="border border-gray-200 rounded-lg p-2.5 bg-gray-50/60">
          <div className="flex items-center gap-2 mb-2">
            <div className="inline-flex rounded-md border border-gray-300 overflow-hidden text-[11px] font-semibold">
              <button type="button" disabled={disabled} onClick={() => setLine(i, { mode: 'existing' })}
                className={`px-2.5 py-1 ${l.mode !== 'new' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-500'}`}>Article existant</button>
              <button type="button" disabled={disabled} onClick={() => setLine(i, { mode: 'new' })}
                className={`px-2.5 py-1 ${l.mode === 'new' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-500'}`}>Nouvel article</button>
            </div>
            <button type="button" onClick={() => rmLine(i)} disabled={disabled || lines.length <= 1}
              className="ml-auto p-1.5 text-gray-400 hover:text-rose-600 disabled:opacity-40">
              <Trash2 size={15} />
            </button>
          </div>
          {l.mode === 'new' ? (
            <div>
              <ItemSpecPicker taxonomy={taxonomy} items={items} onAddOption={onAddOption} disabled={disabled} inputCls={inputCls}
                value={l.spec} onChange={(v) => setLine(i, { spec: v })} />
              <div className="grid sm:grid-cols-[9.5rem_6rem] gap-2 mt-2">
                <div>
                  <label className={sub}>Lieu d'entrée</label>
                  <select className={inputCls} value={l.newLocation} disabled={disabled} onChange={(e) => setLine(i, { newLocation: e.target.value })}>
                    <option value="magasin">Magasin (Buffer)</option>
                    <option value="entrepot">Entrepôt</option>
                  </select>
                  <div className="text-[10px] text-gray-400 mt-0.5">Entrepôt = exception matériel volumineux</div>
                </div>
                <div>
                  <label className={sub}>Quantité</label>
                  <input type="number" min="1" max="10000" className={`${inputCls} text-center`} value={l.qty} disabled={disabled}
                    onChange={(e) => setLine(i, { qty: e.target.value })} />
                </div>
              </div>
            </div>
          ) : (
            <div className="grid sm:grid-cols-[1fr_9.5rem_6rem] gap-2">
              <div>
                <label className={sub}>Article</label>
                <ComboSelect className={inputCls} value={l.itemId} disabled={disabled}
                  onChange={(v) => setLine(i, { itemId: v, location: l.location || 'magasin' })} placeholder="— Choisir un article —"
                  options={items.map((it) => ({
                    id: String(it.id),
                    label: it.name,
                    sub: `${LOCATION_LABEL[it.location] || it.location}${it.stock != null ? ` · stock ${it.stock}` : ''}`
                  }))} />
              </div>
              <div>
                <label className={sub}>Lieu d'entrée</label>
                <select className={inputCls} value={l.location || 'magasin'} disabled={disabled} onChange={(e) => setLine(i, { location: e.target.value })}>
                  <option value="magasin">Magasin (Buffer)</option>
                  <option value="entrepot">Entrepôt</option>
                </select>
                <div className="text-[10px] text-gray-400 mt-0.5">Entrepôt = exception matériel volumineux</div>
              </div>
              <div>
                <label className={sub}>Quantité</label>
                <input type="number" min="1" max="10000" className={`${inputCls} text-center`} value={l.qty} disabled={disabled}
                  onChange={(e) => setLine(i, { qty: e.target.value })} />
              </div>
            </div>
          )}
        </div>
      ))}
      <button type="button" onClick={addLine} disabled={disabled}
        className="text-sm text-indigo-700 font-semibold hover:underline inline-flex items-center gap-1 disabled:opacity-40">
        <Plus size={14} /> Ajouter un article
      </button>
    </div>
  );
};

const normTxt = (v) => String(v || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const stockAtLocation = (it, loc) => {
  const v = it?.stockByLocation?.[loc];
  if (v !== undefined && v !== null) return Number(v) || 0;
  return String(it?.location || '') === loc ? (Number(it?.stock) || 0) : 0;
};

// Sélecteur filtrable (recherche par nom / id / sous-libellé) — utilisé pour
// les sites (« CBBZ0090 — Ngamakosso Border ») et les agents de l'app.
const ComboSelect = ({ options, value, onChange, placeholder = '— Choisir —', className = '', disabled = false, onAddNew = null }) => {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const boxRef = useRef(null);
  const [adding, setAdding] = useState(false);
  const selected = options.find((o) => String(o.id) === String(value));
  const filtered = q.trim()
    ? options.filter((o) => normTxt(o.label).includes(normTxt(q)) || normTxt(o.sub).includes(normTxt(q)) || normTxt(o.id).includes(normTxt(q)))
    : options;

  useEffect(() => {
    if (!open) return undefined;
    const onDocDown = (e) => { if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDocDown);
    document.addEventListener('touchstart', onDocDown);
    return () => {
      document.removeEventListener('mousedown', onDocDown);
      document.removeEventListener('touchstart', onDocDown);
    };
  }, [open]);

  return (
    <div className="relative" ref={boxRef}>
      <div className="relative">
        <input
          className={className}
          style={{ paddingRight: '1.75rem' }}
          placeholder={placeholder}
          disabled={disabled}
          value={open ? q : (selected?.label || '')}
          onFocus={() => { if (!disabled) { setOpen(true); setQ(''); } }}
          onChange={(e) => { setQ(e.target.value); setOpen(true); }}
        />
        <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      </div>
      {open && (
        <div className="absolute z-[70] mt-1 left-0 right-0 max-h-56 overflow-auto bg-white border border-gray-200 rounded-lg shadow-xl">
          <button type="button"
            className="w-full text-left px-3 py-2 text-xs text-gray-400 hover:bg-gray-50"
            onClick={() => { onChange(''); setOpen(false); }}>
            {placeholder}
          </button>
          {filtered.map((o) => (
            <button type="button" key={o.id}
              className={`w-full text-left px-3 py-2 text-sm hover:bg-indigo-50 ${String(o.id) === String(value) ? 'bg-indigo-50 font-semibold text-indigo-800' : 'text-gray-800'}`}
              onClick={() => { onChange(String(o.id)); setOpen(false); }}>
              <div className="leading-tight">{o.label}</div>
              {o.sub ? <div className="text-[10px] text-gray-400 leading-tight">{o.sub}</div> : null}
            </button>
          ))}
          {onAddNew && q.trim() && !options.some((o) => normTxt(o.label) === normTxt(q)) && (
            <button type="button" disabled={adding}
              className="w-full text-left px-3 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 border-t border-gray-100 disabled:opacity-50"
              onClick={async () => {
                setAdding(true);
                try { const v = await onAddNew(q.trim()); if (v) { onChange(v); setOpen(false); setQ(''); } }
                finally { setAdding(false); }
              }}>
              {adding ? 'Ajout…' : `+ Ajouter « ${q.trim()} » à la liste`}
            </button>
          )}
          {!filtered.length && !onAddNew && <div className="px-3 py-3 text-xs text-gray-400">Aucun résultat.</div>}
        </div>
      )}
    </div>
  );
};

// ===== Taxonomie : sélecteur structuré Catégorie > Sous-catégorie > attributs =====
// La désignation est générée (sous-catégorie + valeurs des champs) : fini les
// noms libres divergents et les quasi-doublons. Une sous-catégorie est complète
// quand TOUS ses champs sont renseignés.
const specSub = (spec, taxonomy) => {
  for (const c of taxonomy || []) {
    const s = (c.subcategories || []).find((x) => x.id === spec?.subId);
    if (s) return s;
  }
  return null;
};
const specName = (spec, taxonomy) => {
  const s = specSub(spec, taxonomy);
  if (!s) return '';
  return [s.label, ...(s.fields || []).map((f) => String(spec?.attrs?.[f.id] || '').trim()).filter(Boolean)].join(' ');
};
const specComplete = (spec, taxonomy) => {
  const s = specSub(spec, taxonomy);
  return !!s && (s.fields || []).every((f) => String(spec?.attrs?.[f.id] || '').trim());
};

const ItemSpecPicker = ({ taxonomy, value, onChange, items = [], onAddOption, disabled, inputCls }) => {
  const spec = value || { catId: '', subId: '', attrs: {} };
  const cat = (taxonomy || []).find((c) => c.id === spec.catId);
  const sub = specSub(spec, taxonomy);
  const fields = sub?.fields || [];
  const generated = specName(spec, taxonomy);
  const existing = specComplete(spec, taxonomy) ? items.find((i) => normTxt(i.name) === normTxt(generated)) : null;
  const subCls = 'block text-[10px] font-bold uppercase tracking-wide text-gray-400 mb-0.5';
  return (
    <div className="space-y-2">
      <div className="grid sm:grid-cols-2 gap-2">
        <div>
          <label className={subCls}>Catégorie *</label>
          <select className={inputCls} value={spec.catId || ''} disabled={disabled}
            onChange={(e) => onChange({ catId: e.target.value, subId: '', attrs: {} })}>
            <option value="">— Choisir —</option>
            {(taxonomy || []).map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
        </div>
        <div>
          <label className={subCls}>Sous-catégorie *</label>
          <ComboSelect className={inputCls} value={spec.subId || ''} disabled={disabled || !cat}
            onChange={(v) => onChange({ ...spec, subId: v, attrs: {} })}
            placeholder="— Choisir —"
            options={(cat?.subcategories || []).map((s) => ({ id: s.id, label: s.label, sub: s.unit !== 'pièce' ? `unité : ${s.unit}` : '' }))} />
        </div>
      </div>
      {sub && fields.length > 0 && (
        <div className={`grid gap-2 ${fields.length > 1 ? 'sm:grid-cols-2' : ''}`}>
          {fields.map((f) => (
            <div key={f.id}>
              <label className={subCls}>{f.label} *</label>
              {f.free ? (
                <input className={inputCls} value={spec.attrs?.[f.id] || ''} disabled={disabled} placeholder="Saisie libre"
                  onChange={(e) => onChange({ ...spec, attrs: { ...(spec.attrs || {}), [f.id]: e.target.value } })} />
              ) : (
                <ComboSelect className={inputCls} value={spec.attrs?.[f.id] || ''} disabled={disabled}
                  onChange={(v) => onChange({ ...spec, attrs: { ...(spec.attrs || {}), [f.id]: v } })}
                  placeholder="— Choisir —"
                  options={(f.options || []).map((o) => ({ id: o.value, label: o.value }))}
                  onAddNew={onAddOption ? (q) => onAddOption(f.id, q) : null} />
              )}
            </div>
          ))}
        </div>
      )}
      {generated && (
        <div className="text-[11px]">
          <span className="font-semibold text-gray-600">→ Désignation : « {generated} »</span>
          {existing && <span className="ml-2 font-bold text-amber-700">Déjà au catalogue — l'article existant sera utilisé</span>}
        </div>
      )}
    </div>
  );
};

const SignBlock = ({ sigImg, setSigImg, sigName, setSigName }) => (
  <div>
    <SignaturePad onChange={setSigImg} />
    <div className="mt-2">
      <input
        type="text" value={sigName} onChange={(e) => setSigName(e.target.value)}
        placeholder="…ou tapez le nom du signataire"
        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
      />
      {sigImg && <div className="text-[11px] text-emerald-700 mt-1">Signature dessinée enregistrée ✓</div>}
    </div>
  </div>
);

// ============================== MODAL ==============================
const HtcWarehouseModal = ({ open, onClose, apiFetchJson, isManager, sites = [], initialTab = 'stock', initialStockLoc = 'entrepot', initialStockFilter = 'all', initialMovementType = 'all' }) => {
  const [tab, setTab] = useState(initialTab);
  const [items, setItems] = useState([]);
  const [requests, setRequests] = useState([]);
  const [pendingCount, setPendingCount] = useState(0);
  const [movements, setMovements] = useState([]);
  const [stats, setStats] = useState(null);
  const [busy, setBusy] = useState(false);
  const [stockLoc, setStockLoc] = useState(initialStockLoc);
  const [stockView, setStockView] = useState('cards');
  const [stockQ, setStockQ] = useState('');
  const [stockFilter, setStockFilter] = useState(initialStockFilter); // 'all' | 'ruptures'
  const [agents, setAgents] = useState([]);

  // Export Excel
  const [expDs, setExpDs] = useState('bons');
  const [expType, setExpType] = useState('all');
  const [expFrom, setExpFrom] = useState('');
  const [expTo, setExpTo] = useState('');
  const [expBusy, setExpBusy] = useState(false);

  // Filtres bons
  const [mvType, setMvType] = useState(initialMovementType);
  const [mvLoc, setMvLoc] = useState('all');
  const [mvQ, setMvQ] = useState('');
  const [mvFrom, setMvFrom] = useState('');
  const [mvTo, setMvTo] = useState('');

  // Nouvelle demande / entrée
  const [formOpen, setFormOpen] = useState(false);
  const [formLines, setFormLines] = useState([{ itemId: '', qty: 1 }]);
  const [formSite, setFormSite] = useState('');
  const [formSiteIds, setFormSiteIds] = useState([]); // multi-sites (demande globale)
  const [formKind, setFormKind] = useState('site'); // 'site' | 'dotation' | 'component'
  const [formComps, setFormComps] = useState([compBlankSpec()]); // composants GE (sélecteur structuré)
  const [dotAgentId, setDotAgentId] = useState('');
  const [dotAgentName, setDotAgentName] = useState('');
  const [dotOther, setDotOther] = useState(false); // agent interne hors maintenance (pas de compte)
  const [dotOtherName, setDotOtherName] = useState('');
  const [dotOtherRole, setDotOtherRole] = useState('');
  const [formSigImg, setFormSigImg] = useState('');
  const [formSigName, setFormSigName] = useState('');
  const [formReason, setFormReason] = useState('');
  const [formNotes, setFormNotes] = useState('');
  const [onBehalf, setOnBehalf] = useState(false);
  const [behalfRole, setBehalfRole] = useState('htc_supervisor');
  const [behalfName, setBehalfName] = useState('');

  // Prélèvement de composants direct (magasinier) — PC
  const [pcOpen, setPcOpen] = useState(false);
  const pcBlankLine = () => ({ sourceItemId: '', sourceRef: '', spec: { catId: '', subId: '', attrs: {} }, qty: 1, dest: 'mounted', destItemId: '', destRef: '' });
  const [pcLines, setPcLines] = useState([pcBlankLine()]);
  const [pcSite, setPcSite] = useState('');
  const [pcBeneficiary, setPcBeneficiary] = useState('');
  const [pcDate, setPcDate] = useState('');
  const [pcReason, setPcReason] = useState('');
  const [pcSigImg, setPcSigImg] = useState('');
  const [pcSigName, setPcSigName] = useState('');

  // Entrée directe
  const [entryOpen, setEntryOpen] = useState(false);
  const entryBlankLine = { mode: 'existing', itemId: '', qty: 1, location: 'magasin', spec: { catId: '', subId: '', attrs: {} }, newLocation: 'magasin' };
  const [entryLines, setEntryLines] = useState([entryBlankLine]);
  const [entryDate, setEntryDate] = useState('');
  const [entryReason, setEntryReason] = useState('');
  const [entrySupplier, setEntrySupplier] = useState('');

  // Traitement demande
  const [procReq, setProcReq] = useState(null); // {mode:'issue'|'reject', request}
  const [procSources, setProcSources] = useState({}); // {compLineId: {itemId, ref}} — GE source par ligne composant
  const [procDate, setProcDate] = useState('');
  const [procReason, setProcReason] = useState('');
  const [procSigImg, setProcSigImg] = useState('');
  const [procSigName, setProcSigName] = useState('');

  // Récupération terrain (matériel ramené d'un site, jamais passé par le stock STHIC)
  const [recOpen, setRecOpen] = useState(false);
  const recBlankLine = { mode: 'existing', itemId: '', qty: 1, condition: 'fonctionnel', location: 'entrepot', spec: { catId: '', subId: '', attrs: {} }, newLocation: 'entrepot' };
  const [recLines, setRecLines] = useState([recBlankLine]);
  const [recSite, setRecSite] = useState('');
  const [recInitial, setRecInitial] = useState(false);
  const [recOrigin, setRecOrigin] = useState('');
  const [recReturner, setRecReturner] = useState('');
  const [recReturnerRole, setRecReturnerRole] = useState('technician');
  const [recDate, setRecDate] = useState('');
  const [recReason, setRecReason] = useState('');
  const [recSigImg, setRecSigImg] = useState('');
  const [recSigName, setRecSigName] = useState('');

  // Transitions Retour Site : réintégration (réparé → stock) / remise client HTC
  const [transOpen, setTransOpen] = useState(null); // { mode: 'reinstatement'|'client_return' }
  const [transItem, setTransItem] = useState('');
  const [transCond, setTransCond] = useState('a_reparer');
  const [transQty, setTransQty] = useState(1);
  const [transAgent, setTransAgent] = useState('');
  const [transBeneficiary, setTransBeneficiary] = useState('Client HTC');
  const [transDestination, setTransDestination] = useState('entrepot');
  const [transReason, setTransReason] = useState('');
  const [transDate, setTransDate] = useState('');
  const [transSigImg, setTransSigImg] = useState('');
  const [transSigName, setTransSigName] = useState('');

  // Import en masse (inventaire initial)
  const [importOpen, setImportOpen] = useState(false);
  const [importText, setImportText] = useState('');
  const [importResult, setImportResult] = useState(null);
  const [importMode, setImportMode] = useState('initial'); // 'initial' | 'reception'

  // Retour
  const [retMv, setRetMv] = useState(null);
  const [retLines, setRetLines] = useState({});
  const [retDests, setRetDests] = useState({});
  const [retDate, setRetDate] = useState('');
  const [retSigImg, setRetSigImg] = useState('');
  const [retSigName, setRetSigName] = useState('');
  const [retAgent, setRetAgent] = useState('');
  const [retProvenance, setRetProvenance] = useState('');

  // Métadonnées administratives des bons (SMR / SWO / bénéficiaire…)
  const [entrySenderType, setEntrySenderType] = useState('htc');
  const [entrySenderRole, setEntrySenderRole] = useState('htc_logistician');
  const [entrySmr, setEntrySmr] = useState('');
  const [entryBeneficiary, setEntryBeneficiary] = useState('Magasin STHIC');
  const [formSwo, setFormSwo] = useState('');
  const [procSwo, setProcSwo] = useState('');
  const [procBeneficiary, setProcBeneficiary] = useState('');

  // Articles
  const [itemForm, setItemForm] = useState({ id: '', name: '', category: 'other', location: 'magasin', unit: 'pièce', notes: '' });
  const [itemSpec, setItemSpec] = useState({ catId: '', subId: '', attrs: {} });
  const [taxonomy, setTaxonomy] = useState([]);
  const [taxInputs, setTaxInputs] = useState({});

  const loadItems = useCallback(async () => {
    const d = await apiFetchJson('/api/htc/items?all=1');
    setItems(d.items || []);
  }, [apiFetchJson]);

  const loadTaxonomy = useCallback(async () => {
    try {
      const d = await apiFetchJson(`/api/htc/taxonomy${isManager ? '?all=1' : ''}`);
      setTaxonomy(d.categories || []);
    } catch { setTaxonomy([]); }
  }, [apiFetchJson, isManager]);

  // « + Ajouter » sur un champ d'attribut : la valeur entre au référentiel et
  // devient sélectionnable pour tous — la libre saisie canalisée.
  const addTaxOption = useCallback(async (fieldId, val) => {
    try {
      const res = await apiFetchJson('/api/htc/taxonomy', { method: 'POST', body: JSON.stringify({ action: 'add_option', fieldId, value: val }) });
      const opt = res?.option;
      if (opt?.value) {
        setTaxonomy((t) => t.map((c) => ({
          ...c,
          subcategories: (c.subcategories || []).map((s) => ({
            ...s,
            fields: (s.fields || []).map((f) => (f.id === fieldId && !(f.options || []).some((o) => o.value === opt.value)
              ? { ...f, options: [...(f.options || []), { id: opt.id || opt.value, value: opt.value }] }
              : f))
          }))
        })));
        return opt.value;
      }
    } catch (e) { alert(e.message || 'Ajout impossible.'); }
    return '';
  }, [apiFetchJson]);

  // Actions du référentiel (onglet Taxonomie, magasinier/admin).
  const taxAction = async (payload) => {
    setBusy(true);
    try {
      await apiFetchJson('/api/htc/taxonomy', { method: 'POST', body: JSON.stringify(payload) });
      await loadTaxonomy();
    } catch (e) { alert(e.message || 'Erreur.'); }
    finally { setBusy(false); }
  };

  const loadRequests = useCallback(async () => {
    const d = await apiFetchJson('/api/htc/requests');
    setRequests(d.requests || []);
    setPendingCount(Number(d.pendingCount || 0));
  }, [apiFetchJson]);

  const loadMovements = useCallback(async () => {
    if (!isManager) return;
    const p = new URLSearchParams();
    if (mvType !== 'all') p.set('type', mvType);
    if (mvLoc !== 'all') p.set('location', mvLoc);
    if (mvQ) p.set('q', mvQ);
    if (mvFrom) p.set('from', mvFrom);
    if (mvTo) p.set('to', mvTo);
    const d = await apiFetchJson(`/api/htc/movements?${p.toString()}`);
    setMovements(d.movements || []);
  }, [apiFetchJson, isManager, mvType, mvLoc, mvQ, mvFrom, mvTo]);

  const loadStats = useCallback(async () => {
    if (!isManager) return;
    const d = await apiFetchJson('/api/htc/stats');
    setStats(d.stats || null);
  }, [apiFetchJson, isManager]);

  const loadAgents = useCallback(async () => {
    try {
      const d = await apiFetchJson('/api/htc/agents');
      setAgents(d.agents || []);
    } catch { setAgents([]); }
  }, [apiFetchJson]);

  // Export XLSX : magasinier → tout ; terrain (FS/tech) → demandes + bons à son nom.
  const exportXlsx = async () => {
    setExpBusy(true);
    try {
      const dateOk = (iso) => (!expFrom || String(iso || '').slice(0, 10) >= expFrom) && (!expTo || String(iso || '').slice(0, 10) <= expTo);
      const wb = XLSX.utils.book_new();
      const suffix = `_${new Date().toISOString().slice(0, 10)}`;

      if (expDs === 'demandes') {
        const d = await apiFetchJson('/api/htc/requests');
        const reqs = (d.requests || []).filter((r) => dateOk(r.createdAt));
        const rows = [];
        for (const r of reqs) {
          const isCompReq = r.requestKind === 'component';
          for (const l of (isCompReq ? (r.componentLines?.length ? r.componentLines : [null]) : (r.lines?.length ? r.lines : [null]))) {
            rows.push({
              'N° demande': r.requestNumber, Statut: STATUS_LABEL[r.status] || r.status,
              Couloir: r.requestKind === 'dotation' ? 'Dotation' : isCompReq ? 'Composant GE' : 'Site',
              'Agent doté': r.requestKind === 'dotation' ? (r.beneficiaryName || '') : '',
              Demandeur: r.requesterName || '', Fonction: REQUESTER_ROLE_LABEL[r.requesterRole] || r.requesterRole || '',
              'Site destination': r.siteName || '', Article: isCompReq ? (l?.component || '') : (l?.itemName || ''), 'Qté demandée': l?.qty ?? '',
              'N° SWO': r.swoNumber || '', 'Créée le': fmtDate(r.createdAt),
              Motif: r.reason || ''
            });
          }
        }
        XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), 'Demandes');
        XLSX.writeFile(wb, `demandes_htc${suffix}.xlsx`);
      } else {
        const p = new URLSearchParams();
        if (!isManager) p.set('mine', '1');
        if (expType !== 'all') p.set('type', expType);
        if (expFrom) p.set('from', expFrom);
        if (expTo) p.set('to', expTo);
        const d = await apiFetchJson(`/api/htc/movements?${p.toString()}`);
        const rows = [];
        for (const m of (d.movements || [])) {
          const isCompMv = m.type === 'component' || m.type === 'component_return';
          for (const l of (isCompMv ? (m.componentLines?.length ? m.componentLines : [null]) : (m.lines?.length ? m.lines : [null]))) {
            rows.push({
              'N° bon': m.number, Type: TYPE_LABEL[m.type] || m.type, Date: fmtDate(m.movementDate),
              'Lieu de stockage': LOCATION_LABEL[m.location] || m.location || '',
              Site: m.siteName || '', 'Demandeur / Agent': m.requesterName || m.agentName || '',
              'Fonction': REQUESTER_ROLE_LABEL[m.requesterRole] || m.requesterRole || '',
              Article: isCompMv ? (l?.component || '') : (l?.itemName || ''), 'Qté': l?.qty ?? '', 'Qté retournée': l?.qtyReturned ?? '',
              'État': l?.condition ? (CONDITION_LABEL[l.condition] || l.condition) : '',
              'GE source': isCompMv ? (l?.sourceItemName || '') : '', 'Réf. GE': isCompMv ? (l?.sourceRef || '') : '',
              'N° SMR': m.smrNumber || '', 'N° SWO': m.swoNumber || '',
              'Bénéficiaire / Destination': m.beneficiary || m.provenance || '',
              Statut: m.status || '', 'Magasinier': m.createdByName || '', 'Créé par (ID)': m.createdBy || ''
            });
          }
        }
        XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), 'Bons');
        XLSX.writeFile(wb, `bons_htc${suffix}.xlsx`);
      }
    } catch (e) {
      alert(e.message || 'Export impossible.');
    } finally {
      setExpBusy(false);
    }
  };

  const refresh = useCallback(async () => {
    setBusy(true);
    try { await Promise.all([loadItems(), loadRequests(), loadMovements(), loadStats(), loadAgents(), loadTaxonomy()]); }
    catch (e) { alert(e.message || 'Erreur de chargement.'); }
    finally { setBusy(false); }
  }, [loadItems, loadRequests, loadMovements, loadStats, loadAgents, loadTaxonomy]);

  useEffect(() => { if (open) { setTab(isManager ? initialTab : (['stock', 'demandes', 'export'].includes(initialTab) ? initialTab : 'demandes')); setStockLoc(['all', 'entrepot', 'magasin'].includes(initialStockLoc) ? initialStockLoc : 'all'); setStockFilter(initialStockFilter); setMvType(initialMovementType); refresh(); } }, [open]); // eslint-disable-line
  useEffect(() => { if (open && isManager) loadMovements().catch(() => {}); }, [mvType, mvLoc, mvFrom, mvTo]); // eslint-disable-line

  const itemsByLoc = useMemo(() => {
    const visibleAt = (i, loc) => {
      const anyPhysical = stockAtLocation(i, 'entrepot') !== 0 || stockAtLocation(i, 'magasin') !== 0;
      return stockAtLocation(i, loc) !== 0 || (!anyPhysical && i.location === loc);
    };
    return {
      all: items.filter((i) => i.active),
      // L'Entrepôt inclut sa zone Retour Site : le matériel en quarantaine y
      // est physiquement stocké — il doit être visible ici, badgé.
      entrepot: items.filter((i) => i.active && (visibleAt(i, 'entrepot') || Number(i.stockSite) > 0)),
      magasin: items.filter((i) => i.active && visibleAt(i, 'magasin'))
    };
  }, [items]);

  // Recherche par frappe + filtre ruptures — appliqués aux espaces de stock.
  const stockList = useMemo(() => {
    const q = normTxt(stockQ);
    const match = (it) => !q || normTxt(it.name).includes(q) || normTxt(it.category).includes(q) || normTxt(it.notes).includes(q);
    const rupt = (it) => (stockFilter === 'ruptures' ? Number(it.stock) <= 0 : true);
    return {
      all: itemsByLoc.all.filter((i) => match(i) && rupt(i)),
      entrepot: itemsByLoc.entrepot.filter((i) => match(i) && rupt(i)),
      magasin: itemsByLoc.magasin.filter((i) => match(i) && rupt(i))
    };
  }, [itemsByLoc, items, stockQ, stockFilter]);

  // Totaux de secours calculés côté client ; les cartes priorisent les totaux
  // serveur du registre (stats.stockLocations) dès qu'ils sont disponibles.
  const dash = useMemo(() => ({
    stockEntrepot: itemsByLoc.all.reduce((s, i) => s + stockAtLocation(i, 'entrepot'), 0),
    stockMagasin: itemsByLoc.all.reduce((s, i) => s + stockAtLocation(i, 'magasin'), 0),
    stockRetourSite: items.reduce((s, i) => s + (i.active ? Number(i.stockSite) || 0 : 0), 0),
    articles: items.filter((i) => i.active).length,
    ruptures: items.filter((i) => i.active && Number(i.stock) <= 0).length
  }), [items, itemsByLoc]);

  const sitesBzv = useMemo(() => (sites || []), [sites]);
  // Libellé clair d'un site : « CBBZ0090 — Ngamakosso Border ».
  const siteLabel = (s) => [s?.idSite, s?.nameSite].filter(Boolean).join(' — ') || s?.name || s?.site_name || s?.idSite || s?.id || '';
  const siteOptions = useMemo(() => ([
    { id: DIVERS_SITE_ID, label: DIVERS_SITE_LABEL, sub: 'Destination groupée — sans énumérer les sites' },
    ...sitesBzv.map((s) => ({
      id: String(s.id),
      label: siteLabel(s),
      sub: s.idSite && s.nameSite ? `ID : ${s.idSite}` : ''
    }))
  ]), [sitesBzv]);
  // GE sources/destinataires d'un prélèvement : articles de la sous-catégorie
  // « Groupe électrogène » en priorité — repli sur tout le catalogue actif.
  const geOptions = useMemo(() => {
    const ge = items.filter((it) => it.active && it.subcategoryId === 's_groupe_electrogene');
    const list = ge.length ? ge : items.filter((it) => it.active);
    return list.map((it) => ({
      id: it.id, label: it.name,
      sub: `${LOCATION_LABEL[it.location] || it.location}${it.subcategoryLabel ? ` · ${it.subcategoryLabel}` : ''}`
    }));
  }, [items]);
  const agentOptions = useMemo(() => agents.map((a) => ({
    id: a.name,
    label: a.name,
    sub: a.roleLabel
  })), [agents]);
  const agentOptionsByRole = useCallback((role) => agents
    .filter((a) => a.role === role)
    .map((a) => ({ id: a.name, label: a.name, sub: a.roleLabel })), [agents]);

  const submitRequest = async () => {
    const isComp = formKind === 'component';
    const lines = formLines.filter((l) => l.itemId && Number(l.qty) >= 1);
    const components = formComps.filter((l) => specComplete(l.spec, taxonomy) && Number(l.qty) >= 1);
    if (isComp && !components.length) return alert('Ajoute au moins un composant.');
    if (!isComp && !lines.length) return alert('Ajoute au moins un article.');
    const site = sitesBzv.find((s) => String(s.id) === String(formSite));
    const divers = formSiteIds.includes(DIVERS_SITE_ID);
    const realSiteIds = divers ? [] : formSiteIds;
    setBusy(true);
    try {
      await apiFetchJson('/api/htc/requests', {
        method: 'POST',
        body: JSON.stringify({
          lines: isComp ? [] : lines.map((l) => ({ itemId: l.itemId, qty: Number(l.qty) })),
          ...(isComp ? { components: components.map((l) => ({ spec: { subcategoryId: l.spec.subId, attrs: l.spec.attrs }, qty: Number(l.qty) })) } : {}),
          siteId: divers ? '' : (site?.id || ''), siteName: divers ? DIVERS_SITE_LABEL : (site ? siteLabel(site) : ''),
          siteIds: realSiteIds, siteNames: realSiteIds.map((sid) => { const s = sitesBzv.find((x) => String(x.id) === String(sid)); return s ? siteLabel(s) : ''; }),
          requestKind: formKind,
          ...(formKind === 'dotation' ? (dotOther
            ? { beneficiaryName: dotOtherName.trim(), beneficiaryRole: dotOtherRole.trim() }
            : { beneficiaryUserId: dotAgentId, beneficiaryName: dotAgentName }) : {}),
          signatureName: formSigName, signatureImage: formSigImg,
          reason: formReason, notes: formNotes, swoNumber: formSwo,
          ...(onBehalf && isManager ? { onBehalf: { role: behalfRole, name: behalfName } } : {})
        })
      });
      setFormOpen(false); setFormLines([{ itemId: '', qty: 1 }]); setFormComps([compBlankSpec()]); setFormSite(''); setFormSiteIds([]); setFormKind('site');
      setDotAgentId(''); setDotAgentName(''); setDotOther(false); setDotOtherName(''); setDotOtherRole('');
      setFormSigImg(''); setFormSigName(''); setFormReason(''); setFormNotes(''); setFormSwo('');
      setOnBehalf(false); setBehalfName('');
      await loadRequests();
      alert('Demande envoyée au magasinier.');
    } catch (e) { alert(e.message || 'Erreur.'); }
    finally { setBusy(false); }
  };

  // FS/tech : « Demander » depuis le stock → pré-remplit la demande avec l'article choisi.
  const requestItem = (it) => {
    setFormLines((prev) => {
      const base = (formOpen ? prev : [{ itemId: '', qty: 1 }]).filter((l) => l.itemId);
      if (base.some((l) => String(l.itemId) === String(it.id))) return base.length ? base : [{ itemId: '', qty: 1 }];
      return [...base, { itemId: it.id, qty: 1 }];
    });
    setFormOpen(true);
    setTab('demandes');
  };

  // Magasinier : raccourci « Entrée » depuis une carte stock → BE pré-rempli.
  const entryItem = (it) => {
    setEntryLines([{ ...entryBlankLine, itemId: it.id }]);
    setEntryOpen(true);
  };

  const cancelRequest = async (r) => {
    if (!window.confirm(`Annuler la demande ${r.requestNumber} ?`)) return;
    setBusy(true);
    try { await apiFetchJson(`/api/htc/requests/${r.id}`, { method: 'PATCH', body: JSON.stringify({ action: 'cancel' }) }); await loadRequests(); }
    catch (e) { alert(e.message || 'Erreur.'); }
    finally { setBusy(false); }
  };

  // Défaut de prélèvement : Magasin d'abord (univers du neuf) s'il couvre la
  // quantité, sinon Entrepôt (seconde main) s'il couvre, sinon Magasin — la
  // pénurie sera signalée et le magasinier tranche en dernier ressort.
  const smartSourceLoc = (l) => {
    const it = items.find((x) => String(x.id) === String(l.itemId));
    if (!it) return 'magasin';
    const need = Number(l.qty) || 0;
    if (stockAtLocation(it, 'magasin') >= need) return 'magasin';
    if (stockAtLocation(it, 'entrepot') >= need) return 'entrepot';
    return 'magasin';
  };

  const processRequest = async (force = false) => {
    if (!procReq) return;
    setBusy(true);
    try {
      if (procReq.mode === 'reject') {
        if (!procReason.trim()) { alert('Motif de refus requis.'); setBusy(false); return; }
        await apiFetchJson(`/api/htc/requests/${procReq.request.id}/process`, {
          method: 'POST', body: JSON.stringify({ action: 'reject', rejectReason: procReason })
        });
      } else {
        const res = await apiFetchJson(`/api/htc/requests/${procReq.request.id}/process`, {
          method: 'POST',
          body: JSON.stringify({
            action: 'issue', movementDate: procDate || undefined, signatureName: procSigName, signatureImage: procSigImg, swoNumber: procSwo, beneficiaryName: procBeneficiary, force,
            ...(procReq.request.requestKind === 'component' ? {
              sources: Object.fromEntries((procReq.request.componentLines || []).map((cl) => [
                cl.id, {
                  itemId: procSources[cl.id]?.itemId || '', ref: procSources[cl.id]?.ref || '',
                  dest: procSources[cl.id]?.dest || 'mounted',
                  destItemId: procSources[cl.id]?.destItemId || '', destRef: procSources[cl.id]?.destRef || ''
                }
              ]))
            } : { lineSources: procSources })
          })
        });
        if (res?.movement) printBon(res.movement);
      }
      setProcReq(null); setProcReason(''); setProcSigImg(''); setProcSigName(''); setProcDate(''); setProcSources({}); setProcBeneficiary('');
      await Promise.all([loadRequests(), loadMovements(), loadItems(), loadStats()]);
    } catch (e) {
      if (e?.data?.shortage && !force) {
        const msg = (e.data.shortages || []).map((s) => `• ${s.itemName} : demandé ${s.requested}, dispo ${s.available}`).join('\n');
        if (window.confirm(`Stock insuffisant :\n${msg}\n\nForcer la sortie quand même ?`)) {
          setBusy(false);
          return processRequest(true);
        }
      } else alert(e.message || 'Erreur.');
    } finally { setBusy(false); }
  };

  const submitEntry = async () => {
    const lines = entryLines.filter((l) => (l.mode === 'new' ? specComplete(l.spec, taxonomy) : l.itemId) && Number(l.qty) >= 1);
    if (!lines.length) return alert('Ajoute au moins un article.');
    setBusy(true);
    try {
      const res = await apiFetchJson('/api/htc/movements', {
        method: 'POST',
        body: JSON.stringify({
          lines: lines.map((l) => (l.mode === 'new'
            ? { newItem: { subcategoryId: l.spec.subId, attrs: l.spec.attrs, location: l.newLocation }, qty: Number(l.qty) }
            : { itemId: l.itemId, qty: Number(l.qty), location: l.location || 'entrepot' })),
          movementDate: entryDate || undefined, reason: entryReason,
          senderType: entrySenderType, supplierName: entrySupplier, requesterRole: entrySenderRole,
          smrNumber: entrySmr, beneficiary: entryBeneficiary
        })
      });
      setEntryOpen(false); setEntryLines([{ ...entryBlankLine }]); setEntryDate(''); setEntryReason(''); setEntrySupplier(''); setEntrySmr(''); setEntryBeneficiary('Magasin STHIC'); setEntrySenderType('htc'); setEntrySenderRole('htc_logistician');
      await Promise.all([loadMovements(), loadItems(), loadStats()]);
      if (res?.movement && window.confirm(`Bon ${res.movement.number} créé. Imprimer ?`)) printBon(res.movement);
    } catch (e) { alert(e.message || 'Erreur.'); }
    finally { setBusy(false); }
  };

  // Bon de prélèvement de composants direct (magasinier) — par ligne :
  // « Monté sur un GE » (traçabilité) ou « → Stock Entrepôt » (entrée en stock).
  const submitPc = async () => {
    const valid = (l) => l.sourceItemId && specComplete(l.spec, taxonomy) && Number(l.qty) >= 1
      && (l.dest === 'stock' || (l.dest === 'mounted' && l.destItemId));
    const lines = pcLines.filter(valid);
    if (!lines.length) return alert('Renseigne au moins un composant complet (GE source, composant, destination).');
    if (!pcSigImg && !pcSigName.trim()) return alert('Signature requise.');
    const site = sitesBzv.find((s) => String(s.id) === String(pcSite));
    const pcDivers = String(pcSite) === DIVERS_SITE_ID;
    setBusy(true);
    try {
      const res = await apiFetchJson('/api/htc/movements', {
        method: 'POST',
        body: JSON.stringify({
          type: 'component',
          componentLines: lines.map((l) => ({
            sourceItemId: l.sourceItemId, sourceRef: l.sourceRef.trim(),
            spec: { subcategoryId: l.spec.subId, attrs: l.spec.attrs },
            qty: Number(l.qty), dest: l.dest,
            destItemId: l.dest === 'mounted' ? l.destItemId : '', destRef: l.destRef.trim()
          })),
          movementDate: pcDate || undefined, reason: pcReason,
          siteId: pcDivers ? '' : (site?.id || ''), siteName: pcDivers ? DIVERS_SITE_LABEL : (site ? siteLabel(site) : ''),
          beneficiary: pcBeneficiary.trim(),
          signatureName: pcSigName, signatureImage: pcSigImg
        })
      });
      setPcOpen(false); setPcLines([pcBlankLine()]); setPcSite(''); setPcBeneficiary(''); setPcDate(''); setPcReason(''); setPcSigImg(''); setPcSigName('');
      await Promise.all([loadMovements(), loadItems(), loadStats()]);
      if (res?.movement && window.confirm(`Bon de prélèvement ${res.movement.number} créé. Imprimer ?`)) printBon(res.movement);
    } catch (e) { alert(e.message || 'Erreur.'); }
    finally { setBusy(false); }
  };

  const submitRecovery = async () => {
    const lines = recLines.filter((l) => (l.mode === 'new' ? specComplete(l.spec, taxonomy) : l.itemId) && Number(l.qty) >= 1);
    if (!lines.length) return alert('Ajoute au moins une ligne valide.');
    if (!recInitial && !recSite) return alert('Site de récupération requis.');
    if (!recInitial && !recReturner.trim()) return alert('Indique qui ramène le matériel.');
    const site = sitesBzv.find((s) => String(s.id) === String(recSite));
    const recDivers = String(recSite) === DIVERS_SITE_ID;
    setBusy(true);
    try {
      const res = await apiFetchJson('/api/htc/recoveries', {
        method: 'POST',
        body: JSON.stringify({
          initial: recInitial,
          siteId: recDivers ? '' : (site?.id || ''), siteName: recInitial ? (recOrigin.trim() || 'Inventaire initial') : recDivers ? DIVERS_SITE_LABEL : (site ? siteLabel(site) : recSite),
          returnerName: recReturner.trim(), returnerRole: recInitial ? 'warehouse' : recReturnerRole,
          movementDate: recDate || undefined, reason: recReason,
          signatureName: recSigName, signatureImage: recSigImg,
          lines: lines.map((l) => (l.mode === 'new'
            ? { newItem: { subcategoryId: l.spec.subId, attrs: l.spec.attrs, location: (!recInitial || l.condition !== 'fonctionnel') ? 'entrepot' : l.newLocation }, qty: Number(l.qty), condition: l.condition }
            : { itemId: l.itemId, qty: Number(l.qty), condition: l.condition, location: (!recInitial || l.condition !== 'fonctionnel') ? 'entrepot' : (l.location || 'entrepot') }))
        })
      });
      setRecOpen(false);
      setRecLines([{ ...recBlankLine }]); setRecSite(''); setRecInitial(false); setRecOrigin(''); setRecReturner(''); setRecDate(''); setRecReason(''); setRecSigImg(''); setRecSigName('');
      await Promise.all([loadMovements(), loadItems(), loadStats()]);
      if (res?.movement && window.confirm(`Bon de récupération ${res.movement.number} créé. Imprimer ?`)) printBon(res.movement);
    } catch (e) { alert(e.message || 'Erreur.'); }
    finally { setBusy(false); }
  };

  // Ouvre le dialog de transition Retour Site (réintégration / remise client HTC).
  const openTransition = (mode, item) => {
    const sc = item?.siteCond || {};
    const conds = (mode === 'reinstatement' ? ['defectueux', 'a_reparer'] : ['defectueux', 'a_reparer', 'hs'])
      .filter((c) => Number(sc[c] || 0) > 0);
    setTransOpen({ mode });
    setTransItem(item?.id || '');
    setTransCond(conds[0] || (mode === 'reinstatement' ? 'a_reparer' : 'hs'));
    setTransQty(1); setTransAgent(''); setTransBeneficiary('Client HTC'); setTransDestination('entrepot'); setTransReason(''); setTransDate('');
    setTransSigImg(''); setTransSigName('');
  };

  const transItemObj = items.find((i) => i.id === transItem);
  const transConds = transOpen
    ? (transOpen.mode === 'reinstatement' ? ['defectueux', 'a_reparer'] : ['defectueux', 'a_reparer', 'hs'])
        .filter((c) => Number(transItemObj?.siteCond?.[c] || 0) > 0)
    : [];
  const transRemaining = Number(transItemObj?.siteCond?.[transCond] || 0);

  const submitTransition = async () => {
    if (!transItemObj) return alert('Choisis un article.');
    if (!transConds.includes(transCond)) return alert('Condition sans quarantaine disponible.');
    const q = Math.floor(Number(transQty));
    if (!Number.isFinite(q) || q < 1 || q > transRemaining) return alert(`Quantité invalide (reste ${transRemaining} en quarantaine).`);
    if (!transAgent.trim()) return alert(transOpen.mode === 'reinstatement' ? 'Indique qui a réparé le matériel.' : 'Indique qui remet le matériel.');
    setBusy(true);
    try {
      const res = await apiFetchJson('/api/htc/transitions', {
        method: 'POST',
        body: JSON.stringify({
          type: transOpen.mode, itemId: transItem, qty: q, condition: transCond,
          agentName: transAgent.trim(), beneficiary: transBeneficiary.trim(), destination: transDestination,
          movementDate: transDate || undefined, reason: transReason,
          signatureName: transSigName, signatureImage: transSigImg
        })
      });
      setTransOpen(null);
      await Promise.all([loadMovements(), loadItems(), loadStats()]);
      if (res?.movement && window.confirm(`Bon ${res.movement.number} créé. Imprimer ?`)) printBon(res.movement);
    } catch (e) { alert(e.message || 'Erreur.'); }
    finally { setBusy(false); }
  };

  // Parse « Désignation ; Lieu ; Quantité ; Condition ; Notes » (TAB ou point-virgule)
  const parsedImport = useMemo(() => {
    const norm = (s) => String(s || '').trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const LOC = { entrepot: 'entrepot', e: 'entrepot', warehouse: 'entrepot', magasin: 'magasin', m: 'magasin', buffer: 'magasin', 'buffer stock': 'magasin', 'magasin buffer': 'magasin', 'magasin buffer stock': 'magasin', 'magasin (buffer)': 'magasin' };
    const COND = { '': 'fonctionnel', fonctionnel: 'fonctionnel', f: 'fonctionnel', ok: 'fonctionnel', defectueux: 'defectueux', def: 'defectueux', 'a reparer': 'a_reparer', a_reparer: 'a_reparer', reparer: 'a_reparer', reparation: 'a_reparer', rep: 'a_reparer', hs: 'hs', 'hors service': 'hs', ko: 'hs' };
    return String(importText || '').split(/\r?\n/).map((raw) => {
      const line = raw.trim();
      if (!line) return null;
      const cells = (line.includes('\t') ? line.split('\t') : line.split(';')).map((c) => c.trim());
      // Ligne d'en-tête ignorée où qu'elle soit (Désignation|Lieu|Quantité…)
      // Test sur texte normalisé : « Désignation » → « designation » (l'accent cassait le match).
      const h0 = norm(cells[0]); const h1 = norm(cells[1]); const h2 = norm(cells[2]);
      if (/^(design|article|nom|name|libelle|materiel|item|ref|reference)\b/.test(h0) && (/lieu|location|emplacement|^loc$|^site$|^zone$/.test(h1) || /quant|qty|qte|nombre/.test(h2))) return null;
      const [name = '', locRaw = '', qtyRaw = '', condRaw = '', notesRaw = ''] = cells;
      const locN = norm(locRaw);
      let location = LOC[locN];
      if (!location) {
        if (/magasin|buffer|boutique|reserve/.test(locN)) location = 'magasin';
        else if (/entrepot|warehouse|depot/.test(locN)) location = 'entrepot';
      }
      const qty = Math.floor(Number(String(qtyRaw).replace(/\s/g, '').replace(',', '.')));
      const condN = norm(condRaw);
      let condition = COND[condN];
      if (condition === undefined) {
        if (/fonc|^ok$|bon etat|bonne|nouv|neuf|^new$/.test(condN)) condition = 'fonctionnel';
        else if (/def|panne|casse/.test(condN)) condition = 'defectueux';
        else if (/rep/.test(condN)) condition = 'a_reparer';
        else if (/hs|hors|ko|inutilisable|mort/.test(condN)) condition = 'hs';
      }
      // « Nouveau/Neuf » n'est pas une condition stock — info conservée dans les notes.
      const isNew = /nouv|neuf|^new$/.test(condN);
      const notes = isNew ? `${condRaw}${notesRaw ? ` — ${notesRaw}` : ''}` : notesRaw;
      const err = !name ? 'Désignation vide'
        : !location ? `Lieu inconnu (« ${locRaw} »)`
        : !Number.isFinite(qty) || qty < 0 ? `Quantité invalide (« ${qtyRaw} »)`
        : !condition ? `Condition inconnue (« ${condRaw} »)` : '';
      return { name, location, qty: Number.isFinite(qty) ? qty : 0, condition: condition || 'fonctionnel', notes, err };
    }).filter(Boolean);
  }, [importText]);

  // Fichier .xlsx/.xls/.csv → converti en lignes « ; » pour le même parseur.
  const handleImportFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const buf = await file.arrayBuffer();
      const wb = XLSX.read(buf, { type: 'array' });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(ws, { header: 1, raw: false, defval: '' });
      const text = rows
        .map((r) => (Array.isArray(r) ? r : []).map((c) => String(c ?? '').trim()).join(';'))
        .filter((l) => l.replace(/;/g, '').trim())
        .join('\n');
      if (!text) return alert('Fichier vide ou illisible.');
      setImportText(text);
      setImportResult(null);
    } catch {
      alert('Impossible de lire ce fichier (formats acceptés : .xlsx, .xls, .csv).');
    }
  };

  const submitImport = async () => {
    const rows = parsedImport.filter((r) => !r.err && r.qty > 0);
    if (!rows.length) return alert('Aucune ligne valide à importer.');
    setBusy(true);
    try {
      const res = await apiFetchJson('/api/htc/import', {
        method: 'POST',
        body: JSON.stringify({
          rows: rows.map((r) => ({ name: r.name, location: r.location, qty: r.qty, condition: r.condition, notes: r.notes }))
        })
      });
      setImportResult(res);
      setImportText('');
      await loadItems();
      await Promise.all([loadMovements(), loadItems(), loadStats()]);
    } catch (e) { alert(e.message || 'Erreur.'); }
    finally { setBusy(false); }
  };

  const submitReturn = async () => {
    if (!retMv) return;
    const lines = Object.entries(retLines).filter(([, q]) => Number(q) >= 1).map(([lineId, q]) => ({ lineId, qty: Number(q), location: retDests[lineId] || '' }));
    if (!lines.length) return alert('Sélectionne au moins une ligne à retourner.');
    setBusy(true);
    try {
      const res = await apiFetchJson(`/api/htc/movements/${retMv.id}/return`, {
        method: 'POST',
        body: JSON.stringify({ lines, movementDate: retDate || undefined, signatureName: retSigName, signatureImage: retSigImg, agentName: retAgent, provenance: retProvenance })
      });
      setRetMv(null); setRetLines({}); setRetDests({}); setRetSigImg(''); setRetSigName(''); setRetDate(''); setRetAgent(''); setRetProvenance('');
      await Promise.all([loadMovements(), loadItems(), loadStats()]);
      if (res?.movement && window.confirm(`Bon de retour ${res.movement.number} créé. Imprimer ?`)) printBon(res.movement);
    } catch (e) { alert(e.message || 'Erreur.'); }
    finally { setBusy(false); }
  };

  const saveItem = async () => {
    if (itemForm.id ? !itemForm.name.trim() : !specComplete(itemSpec, taxonomy)) {
      return alert(itemForm.id ? 'Désignation requise.' : 'Complétez la sous-catégorie et tous ses champs.');
    }
    setBusy(true);
    try {
      if (itemForm.id) {
        await apiFetchJson(`/api/htc/items/${itemForm.id}`, { method: 'PATCH', body: JSON.stringify(itemForm) });
      } else {
        await apiFetchJson('/api/htc/items', { method: 'POST', body: JSON.stringify({ subcategoryId: itemSpec.subId, attrs: itemSpec.attrs, location: itemForm.location, notes: itemForm.notes }) });
      }
      setItemForm({ id: '', name: '', category: 'other', location: 'magasin', unit: 'pièce', notes: '' });
      setItemSpec({ catId: '', subId: '', attrs: {} });
      await loadItems();
    } catch (e) { alert(e.message || 'Erreur.'); }
    finally { setBusy(false); }
  };

  const cancelMovement = async (mv) => {
    if (!window.confirm(`Annuler le bon ${mv.number} ?`)) return;
    setBusy(true);
    try { await apiFetchJson(`/api/htc/movements/${mv.id}`, { method: 'PATCH', body: JSON.stringify({ action: 'cancel' }) }); await Promise.all([loadMovements(), loadItems(), loadRequests(), loadStats()]); }
    catch (e) { alert(e.message || 'Erreur.'); }
    finally { setBusy(false); }
  };

  // Réinitialisation TOTALE du module (tests / remise à blanc) — magasinier uniquement.
  const resetModule = async () => {
    if (!window.confirm('Réinitialiser TOUT le module HTC ?\n\nArticles, demandes et tous les bons seront définitivement supprimés.')) return;
    const word = window.prompt('Tapez REINITIALISER pour confirmer la suppression totale :');
    if (String(word || '').trim().toUpperCase() !== 'REINITIALISER') return alert('Annulé — rien n\'a été supprimé.');
    setBusy(true);
    try {
      const res = await apiFetchJson('/api/htc/reset', { method: 'POST', body: JSON.stringify({ confirm: 'REINITIALISER' }) });
      const d = res?.deleted || {};
      alert(`Module réinitialisé.\nArticles : ${d.items ?? 0} · Demandes : ${d.requests ?? 0} · Bons : ${d.movements ?? 0}`);
      setTab('stock');
      await Promise.all([loadMovements(), loadItems(), loadRequests(), loadStats()]);
    } catch (e) { alert(e.message || 'Erreur.'); }
    finally { setBusy(false); }
  };

  const ruptureCount = stats?.ruptureCount ?? dash.ruptures;
  const visibleStockQty = (it) => (stockLoc === 'all' ? (Number(it.stock) || 0) : stockAtLocation(it, stockLoc));

  if (!open) return null;

  const tabs = [
    { id: 'stock', label: 'Stock', icon: Boxes, group: 'ops' },
    { id: 'demandes', label: 'Demandes', badge: isManager ? pendingCount : 0, icon: ClipboardList, group: 'ops' },
    ...(isManager ? [
      { id: 'bons', label: 'Bons', icon: FileText, group: 'ops' },
      { id: 'articles', label: 'Articles', icon: Package, group: 'admin' },
      { id: 'taxonomie', label: 'Taxonomie', icon: Tags, group: 'admin' }
    ] : []),
    { id: 'export', label: 'Export', icon: FileSpreadsheet, group: isManager ? 'admin' : 'ops' }
  ];

  const inputCls = 'border border-gray-300 rounded-lg px-3 py-2 text-sm w-full';
  const labelCls = 'block text-[11px] font-bold uppercase tracking-wide text-gray-500 mb-1';
  const btnPrimary = 'bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 font-semibold text-sm disabled:opacity-60 inline-flex items-center gap-2';
  const btnGhost = 'border border-gray-300 px-3 py-2 rounded-lg hover:bg-gray-50 font-semibold text-sm disabled:opacity-60 inline-flex items-center gap-2';

  const renderNavItem = (t) => {
    const Icon = t.icon;
    const active = tab === t.id;
    return (
      <button key={t.id} onClick={() => setTab(t.id)}
        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
          active ? 'bg-indigo-600 text-white shadow-sm' : 'text-gray-600 hover:bg-gray-200/70 hover:text-gray-900'}`}>
        <Icon size={16} className="shrink-0" />
        <span className="flex-1 text-left truncate">{t.label}</span>
        {t.badge > 0 && <span className={`text-[10px] font-extrabold rounded-full px-1.5 py-0.5 ${active ? 'bg-white/25' : 'bg-amber-500'} text-white`}>{t.badge}</span>}
      </button>
    );
  };

  return (
    <div className="fixed inset-0 bg-indigo-900/35 flex items-center justify-center z-50 p-0 sm:p-3">
      <div className="bg-white w-full h-full sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* En-tête */}
        <div className="flex items-center gap-3 px-5 py-4 border-b bg-gradient-to-r from-indigo-600 via-sky-600 to-indigo-800 text-white">
          <Warehouse size={20} />
          <div className="flex-1">
            <div className="font-bold text-base">Magasin &amp; Stocks HTC</div>
            <div className="text-[11px] text-white/75">Matériel client HTC · Entrepôt &amp; Buffer Stock · BZV/POOL</div>
          </div>
          <button onClick={refresh} disabled={busy} className="hover:bg-white/10 p-1.5 rounded" title="Rafraîchir">
            <RefreshCw size={16} className={busy ? 'animate-spin' : ''} />
          </button>
          <button onClick={onClose} className="hover:bg-white/10 p-1.5 rounded"><X size={18} /></button>
        </div>

        {/* Corps : menu latéral + contenu */}
        <div className="flex-1 flex min-h-0">
          {/* ===== Navigation latérale (desktop) ===== */}
          <aside className="hidden sm:flex w-52 lg:w-60 shrink-0 flex-col border-r border-gray-200 bg-gray-50/70">
            <nav className="flex-1 overflow-y-auto px-2.5 py-3">
              <div className="px-2 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400">Opérations</div>
              {tabs.filter((t) => t.group === 'ops').map((t) => (
                <div key={t.id}>
                  {renderNavItem(t)}
                  {t.id === 'stock' && (
                    <div className="ml-5 mt-0.5 mb-1 space-y-0.5 border-l-2 border-gray-200 pl-2">
                      {[['all', 'Tous'], ['entrepot', 'Entrepôt'], ['magasin', 'Magasin (Buffer)']].map(([loc, lbl]) => (
                        <button key={loc} onClick={() => { setTab('stock'); setStockLoc(loc); }}
                          className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                            tab === 'stock' && stockLoc === loc ? 'bg-indigo-100 text-indigo-800' : 'text-gray-500 hover:bg-gray-200/60 hover:text-gray-800'}`}>
                          {lbl}
                          <span className="text-[10px] opacity-70">({itemsByLoc[loc]?.length ?? 0})</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {tabs.some((t) => t.group === 'admin') && (
                <>
                  <div className="px-2 pt-3 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400">Administration</div>
                  {tabs.filter((t) => t.group === 'admin').map((t) => renderNavItem(t))}
                </>
              )}
            </nav>
            {isManager && (
              <div className="border-t border-gray-200 p-2.5">
                <div className="px-1 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400">Actions rapides</div>
                <div className="space-y-1">
                  <button onClick={() => setEntryOpen(true)} disabled={busy}
                    className="w-full inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-600 text-white text-[13px] font-semibold hover:bg-indigo-700 disabled:opacity-60">
                    <Plus size={14} /> Bon d'entrée
                  </button>
                  <button onClick={() => setRecOpen(true)} disabled={busy}
                    className="w-full inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-sky-700 text-white text-[13px] font-semibold hover:bg-sky-800 disabled:opacity-60">
                    <RotateCcw size={14} /> Récupération site
                  </button>
                  <button onClick={() => setPcOpen(true)} disabled={busy}
                    className="w-full inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-amber-600 text-white text-[13px] font-semibold hover:bg-amber-700 disabled:opacity-60">
                    <Wrench size={14} /> Prélèvement composant
                  </button>
                  <button onClick={() => { setTab('demandes'); setFormOpen(true); }}
                    className="w-full inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-300 text-[13px] font-semibold text-gray-600 hover:bg-gray-100">
                    <ClipboardList size={14} /> Nouvelle demande
                  </button>
                </div>
              </div>
            )}
          </aside>

          <div className="flex-1 flex flex-col min-w-0">
            {/* ===== Navigation mobile — pastilles horizontales ===== */}
            <div className="sm:hidden border-b border-gray-200 bg-gray-50 px-2 py-1.5 overflow-x-auto">
              <div className="flex gap-1 w-max">
                {tabs.map((t) => {
                  const Icon = t.icon;
                  const active = tab === t.id;
                  return (
                    <button key={t.id} onClick={() => setTab(t.id)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold whitespace-nowrap rounded-lg ${
                        active ? 'bg-indigo-600 text-white shadow-sm' : 'bg-gray-200/70 text-gray-500'}`}>
                      <Icon size={13} /> {t.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4">

          {/* ============ STOCK / TABLEAU DE BORD HTC ============ */}
          {tab === 'stock' && (
            <div>
              {/* Dashboard personnalisé — réservé au magasinier */}
              {isManager && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 mb-4">
                <button onClick={() => setTab('demandes')}
                  className="border border-amber-300 bg-amber-50 rounded-xl p-3 text-left hover:bg-amber-100 transition-colors">
                  <div className="text-[10px] font-bold uppercase tracking-wide text-amber-700">Demandes en attente</div>
                  <div className="text-2xl font-extrabold text-amber-800 mt-1">{stats ? stats.pendingRequests : pendingCount}</div>
                  <div className="text-[10px] text-amber-600">à traiter →</div>
                </button>
                <button onClick={() => { setTab('bons'); setMvType('dehors'); }}
                  className="border border-indigo-200 bg-indigo-50/60 rounded-xl p-3 text-left hover:bg-indigo-100 transition-colors">
                  <div className="text-[10px] font-bold uppercase tracking-wide text-indigo-700">Matériel dehors</div>
                  <div className="text-2xl font-extrabold text-indigo-800 mt-1">{stats?.materialOutUnits ?? '—'}</div>
                  <div className="text-[10px] text-indigo-500">{stats?.openExitVouchers ?? 0} bon(s) ouvert(s) →</div>
                </button>
                <button onClick={() => { setStockLoc('entrepot'); setStockFilter('all'); }}
                  className="border border-gray-200 bg-white rounded-xl p-3 text-left hover:bg-gray-50 transition-colors">
                  <div className="text-[10px] font-bold uppercase tracking-wide text-gray-500">Stock Entrepôt</div>
                  <div className="text-2xl font-extrabold text-indigo-800 mt-1">{stats?.stockLocations?.entrepot ?? dash.stockEntrepot}</div>
                  <div className="text-[10px] text-gray-400">pièce(s) dispo{dash.stockRetourSite > 0 ? ` · ${dash.stockRetourSite} en Retour Site` : ''} · {itemsByLoc.entrepot.length} article(s) →</div>
                </button>
                <button onClick={() => { setStockLoc('magasin'); setStockFilter('all'); }}
                  className="border border-gray-200 bg-white rounded-xl p-3 text-left hover:bg-gray-50 transition-colors">
                  <div className="text-[10px] font-bold uppercase tracking-wide text-gray-500">Stock Magasin</div>
                  <div className="text-2xl font-extrabold text-indigo-800 mt-1">{stats?.stockLocations?.magasin ?? dash.stockMagasin}</div>
                  <div className="text-[10px] text-gray-400">buffer · {itemsByLoc.magasin.length} article(s) →</div>
                </button>
                <button onClick={() => { setStockLoc('all'); setStockFilter('ruptures'); }}
                  className={`border rounded-xl p-3 text-left transition-colors ${ruptureCount ? 'border-rose-300 bg-rose-50 hover:bg-rose-100' : 'border-emerald-200 bg-emerald-50/50 hover:bg-emerald-100'}`}>
                  <div className={`text-[10px] font-bold uppercase tracking-wide ${ruptureCount ? 'text-rose-700' : 'text-emerald-700'}`}>Ruptures</div>
                  <div className={`text-2xl font-extrabold mt-1 ${ruptureCount ? 'text-rose-700' : 'text-emerald-700'}`}>{ruptureCount}</div>
                  <div className={`text-[10px] ${ruptureCount ? 'text-rose-500' : 'text-emerald-600'}`}>article(s) en rupture — tous lieux →</div>
                </button>
              </div>
              )}
              {isManager && stats && (
                <div className="flex flex-wrap gap-x-5 gap-y-1 text-[11px] text-gray-500 mb-4 px-1">
                  <span className="font-semibold text-gray-600">Bons ce mois :</span>
                  <span><b className="text-emerald-700">{stats.monthMovements?.entry ?? 0}</b> entrée(s)</span>
                  <span><b className="text-orange-700">{stats.monthMovements?.exit ?? 0}</b> sortie(s)</span>
                  <span><b className="text-indigo-700">{stats.monthMovements?.return ?? 0}</b> retour(s)</span>
                  <span><b className="text-sky-700">{stats.monthMovements?.recovery ?? 0}</b> récupération(s)</span>
                  <span><b className="text-violet-700">{stats.monthMovements?.component ?? 0}</b> prélèvement(s)</span>
                  <span><b className="text-teal-700">{stats.monthMovements?.reinstatement ?? 0}</b> réintégration(s)</span>
                  <span className="text-stone-500">Retour site : <b>{stats?.siteReturnUnits ?? 0}</b> u. non fonctionnelle(s)</span>
                  <span className="ml-auto">{dash.articles} article(s) au catalogue</span>
                </div>
              )}
              {/* Lieu — mobile uniquement ; sur desktop via le sous-menu « Stock » de la barre latérale */}
              <div className="flex gap-1.5 sm:hidden mb-3 overflow-x-auto">
                {[['all', Boxes], ['entrepot', Warehouse], ['magasin', Store]].map(([loc, Icon]) => (
                  <button key={loc} onClick={() => setStockLoc(loc)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap ${
                      stockLoc === loc ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-600 border-gray-300'
                    }`}>
                    <Icon size={13} />
                    {loc === 'all' ? 'Tous' : LOCATION_LABEL[loc]} ({itemsByLoc[loc].length})
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <div className="relative self-center">
                  <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  <input
                    className="border border-gray-300 rounded-lg pl-8 pr-7 py-2 text-sm w-44 sm:w-64"
                    placeholder="Rechercher un article…"
                    value={stockQ} onChange={(e) => setStockQ(e.target.value)}
                  />
                  {stockQ && (
                    <button type="button" onClick={() => setStockQ('')}
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 text-sm leading-none px-1">×</button>
                  )}
                </div>
                {stockFilter === 'ruptures' && (
                  <span className="self-center inline-flex items-center gap-1 text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200 rounded-full px-2.5 py-1.5">
                    Ruptures seulement
                    <button type="button" className="text-rose-400 hover:text-rose-800" onClick={() => setStockFilter('all')}>×</button>
                  </span>
                )}
                {dash.stockRetourSite > 0 && (
                  <span className="self-center text-[11px] font-semibold text-stone-500" title="Zone de quarantaine à l'intérieur de l'Entrepôt — visible dans l'entrée « Entrepôt » du menu latéral">
                    dont {dash.stockRetourSite} en zone Retour Site (Entrepôt)
                  </span>
                )}
                <div className="inline-flex rounded-lg border border-gray-300 overflow-hidden self-center" title="Mode d'affichage">
                  <button onClick={() => setStockView('cards')} title="Vue cartes"
                    className={`px-2.5 py-2 ${stockView === 'cards' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-500 hover:bg-gray-50'}`}>
                    <LayoutGrid size={15} />
                  </button>
                  <button onClick={() => setStockView('list')} title="Vue liste"
                    className={`px-2.5 py-2 border-l border-gray-300 ${stockView === 'list' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-500 hover:bg-gray-50'}`}>
                    <List size={15} />
                  </button>
                </div>
                {isManager && (
                  <div className="grid grid-cols-2 gap-2 w-full sm:hidden">
                    <button onClick={() => { setImportOpen(true); setImportResult(null); }} className="justify-center border border-indigo-300 text-indigo-700 px-3 py-2 rounded-lg hover:bg-indigo-50 font-semibold text-sm disabled:opacity-60 inline-flex items-center gap-2">
                      <Upload size={15} /> Import
                    </button>
                    <button onClick={() => setRecOpen(true)} className="justify-center bg-sky-700 text-white px-3 py-2 rounded-lg hover:bg-sky-800 font-semibold text-sm disabled:opacity-60 inline-flex items-center gap-2">
                      <RotateCcw size={15} /> Récupération
                    </button>
                    <button onClick={() => setPcOpen(true)} className="justify-center bg-amber-600 text-white px-3 py-2 rounded-lg hover:bg-amber-700 font-semibold text-sm disabled:opacity-60 inline-flex items-center gap-2">
                      <Wrench size={15} /> Prélèvement
                    </button>
                    <button onClick={() => setEntryOpen(true)} className={`${btnPrimary} justify-center`}>
                      <Plus size={15} /> Bon d'entrée
                    </button>
                  </div>
                )}
              </div>

              {stockList[stockLoc].length === 0 ? (
                <div className="text-center text-gray-400 py-12 text-sm">
                  {stockQ || stockFilter !== 'all' ? 'Aucun article ne correspond à la recherche.' : (isManager ? "Aucun article dans ce lieu — ajoutez-en via l'onglet Articles." : 'Aucun article disponible dans ce lieu.')}
                </div>
              ) : stockView === 'list' ? (
                <div className="border border-gray-200 rounded-xl overflow-x-auto">
                  <table className="w-full text-xs min-w-[540px]">
                    <thead className="bg-gray-50 text-left text-gray-500">
                      <tr>
                        <th className="px-3 py-2">Article</th>
                        <th className="px-3 py-2 text-center">Stock</th>
                        <th className="px-3 py-2">Quarantaine</th>
                        <th className="px-3 py-2 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stockList[stockLoc].map((it) => {
                        const qOnly = visibleStockQty(it) <= 0 && Number(it.stockSite) > 0;
                        const sc = it.siteCond || {};
                        return (
                        <tr key={it.id} className={`border-t border-gray-100 ${qOnly ? 'bg-stone-50/60' : visibleStockQty(it) <= 0 ? 'bg-rose-50/40' : ''}`}>
                          <td className="px-3 py-2 font-semibold text-gray-800">
                            <span className="inline-flex items-center gap-1.5">{it.name}{visibleStockQty(it) <= 0 && !qOnly && <AlertTriangle size={13} className="text-rose-500" />}</span>
                            <div className="text-[10px] text-gray-400 font-normal">{it.category !== 'other' ? it.category : ''}{it.notes ? ` · ${it.notes}` : ''}</div>
                          </td>
                          <td className={`px-3 py-2 text-center font-extrabold ${qOnly ? 'text-stone-500' : visibleStockQty(it) <= 0 ? 'text-rose-600' : 'text-indigo-700'}`}>
                            {visibleStockQty(it)} <span className="text-[10px] font-semibold text-gray-400">{it.unit}(s)</span>
                            {stockLoc === 'all' && <div className="text-[9px] font-semibold text-gray-400">E : {stockAtLocation(it, 'entrepot')} · M : {stockAtLocation(it, 'magasin')}</div>}
                          </td>
                          <td className="px-3 py-2 text-[10px] font-semibold text-stone-500">
                            {Number(it.stockSite) > 0 ? (
                              <span className="inline-flex flex-wrap items-center gap-1">
                                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-stone-200 text-stone-700 uppercase">Retour Site</span>
                                {Number(sc.defectueux) > 0 && <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">Déf. {sc.defectueux}</span>}
                                {Number(sc.a_reparer) > 0 && <span className="px-1.5 py-0.5 rounded bg-sky-100 text-sky-800">Répar. {sc.a_reparer}</span>}
                                {Number(sc.hs) > 0 && <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-800">HS {sc.hs}</span>}
                              </span>
                            ) : '—'}
                          </td>
                          <td className="px-3 py-2 text-right">
                            <div className="inline-flex flex-wrap gap-1.5 justify-end">
                              {isManager && Number(it.stockSite) > 0 && (
                                <>
                                  <button onClick={() => openTransition('reinstatement', it)}
                                    className="text-[11px] font-bold px-2 py-1 rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 inline-flex items-center gap-1">
                                    <Check size={11} /> Réintégrer
                                  </button>
                                  <button onClick={() => openTransition('client_return', it)}
                                    className="text-[11px] font-bold px-2 py-1 rounded-lg bg-purple-600 text-white hover:bg-purple-700 inline-flex items-center gap-1">
                                    <RotateCcw size={11} /> Remise
                                  </button>
                                </>
                              )}
                              {isManager ? (
                                <button onClick={() => entryItem(it)}
                                  className="text-[11px] font-bold px-2 py-1 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 inline-flex items-center gap-1">
                                  <Plus size={11} /> Entrée
                                </button>
                              ) : (
                                <button onClick={() => requestItem(it)}
                                  className="text-[11px] font-bold px-2 py-1 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 inline-flex items-center gap-1">
                                  <ClipboardList size={11} /> Demander
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3">
                  {stockList[stockLoc].map((it) => {
                    const qOnly = visibleStockQty(it) <= 0 && Number(it.stockSite) > 0;
                    const sc = it.siteCond || {};
                    return (
                    <div key={it.id} className={`border rounded-xl p-3.5 ${qOnly ? 'border-stone-300 bg-stone-50' : visibleStockQty(it) <= 0 ? 'border-rose-300 bg-rose-50/40' : 'border-gray-200 bg-white'}`}>
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-semibold text-sm text-gray-800 leading-snug">{it.name}</div>
                        {visibleStockQty(it) <= 0 && !qOnly && <AlertTriangle size={15} className="text-rose-500 flex-shrink-0 mt-0.5" />}
                      </div>
                      <div className="text-[11px] text-gray-500 mt-0.5">{it.category !== 'other' ? it.category : ''}{it.notes ? ` · ${it.notes}` : ''}</div>
                      <div className={`text-2xl font-extrabold mt-2 ${qOnly ? 'text-stone-500' : visibleStockQty(it) <= 0 ? 'text-rose-600' : 'text-indigo-700'}`}>
                        {visibleStockQty(it)} <span className="text-xs font-semibold text-gray-400">{it.unit}(s)</span>
                      </div>
                      {stockLoc === 'all' && (
                        <div className="text-[10px] font-semibold text-gray-500">Entrepôt : {stockAtLocation(it, 'entrepot')} · Magasin : {stockAtLocation(it, 'magasin')}</div>
                      )}
                      {Number(it.stockSite) > 0 && (
                        <div className="flex flex-wrap items-center gap-1 mt-1.5">
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-stone-200 text-stone-700 uppercase">Retour Site</span>
                          {Number(sc.defectueux) > 0 && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">Déf. {sc.defectueux}</span>}
                          {Number(sc.a_reparer) > 0 && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-100 text-sky-800">Répar. {sc.a_reparer}</span>}
                          {Number(sc.hs) > 0 && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-100 text-rose-800">HS {sc.hs}</span>}
                        </div>
                      )}
                      <div className="flex flex-wrap gap-2 mt-2.5">
                        {isManager && Number(it.stockSite) > 0 && (
                          <>
                            <button onClick={() => openTransition('reinstatement', it)}
                              className="text-[11px] font-bold px-2.5 py-1.5 rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 inline-flex items-center gap-1">
                              <Check size={12} /> Réintégrer
                            </button>
                            <button onClick={() => openTransition('client_return', it)}
                              className="text-[11px] font-bold px-2.5 py-1.5 rounded-lg bg-purple-600 text-white hover:bg-purple-700 inline-flex items-center gap-1">
                              <RotateCcw size={12} /> Remise
                            </button>
                          </>
                        )}
                        {isManager ? (
                          <button onClick={() => entryItem(it)}
                            className="text-[11px] font-bold px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 inline-flex items-center gap-1">
                            <Plus size={12} /> Entrée
                          </button>
                        ) : (
                          <button onClick={() => requestItem(it)}
                            className="text-[11px] font-bold px-2.5 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 inline-flex items-center gap-1">
                            <ClipboardList size={12} /> Demander
                          </button>
                        )}
                      </div>
                    </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ============ DEMANDES ============ */}
          {tab === 'demandes' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="text-sm font-semibold text-gray-700">
                  {isManager ? `Demandes (${pendingCount} en attente)` : 'Mes demandes de matériel'}
                </div>
                <button onClick={() => setFormOpen(true)} className={btnPrimary}><Plus size={15} /> Nouvelle demande</button>
              </div>

              {formOpen && (
                <div className="border border-indigo-200 bg-indigo-50/40 rounded-xl p-4 mb-4">
                  <div className="font-bold text-sm text-indigo-900 mb-3">Nouvelle demande de matériel</div>
                  {isManager && (
                    <label className="flex items-center gap-2 text-sm mb-3">
                      <input type="checkbox" checked={onBehalf} onChange={(e) => setOnBehalf(e.target.checked)} />
                      <span>Encoder pour un tiers (ex. Superviseur Zonal HTC sans compte)</span>
                    </label>
                  )}
                  {onBehalf && isManager && (
                    <div className="grid sm:grid-cols-2 gap-2 mb-3">
                      <div>
                        <label className={labelCls}>Fonction du demandeur</label>
                        <select className={inputCls} value={behalfRole} onChange={(e) => setBehalfRole(e.target.value)}>
                          <option value="htc_supervisor">Superviseur Zonal HTC</option>
                          <option value="field_supervisor">Field Supervisor</option>
                          <option value="technician">Technicien</option>
                        </select>
                      </div>
                      <div>
                        <label className={labelCls}>Nom complet du demandeur *</label>
                        {behalfRole === 'htc_supervisor' ? (
                          // Client HTC : seul le magasinier saisit ce nom à la main —
                          // les agents STHIC se choisissent dans la liste.
                          <input className={inputCls} placeholder="Nom et prénom (personne HTC)" value={behalfName} onChange={(e) => setBehalfName(e.target.value)} />
                        ) : (
                          <ComboSelect className={inputCls} options={agentOptionsByRole(behalfRole)}
                            value={behalfName} onChange={setBehalfName} placeholder="— Choisir un agent —" />
                        )}
                      </div>
                    </div>
                  )}
                  <div className="mt-3">
                    <label className={labelCls}>Objet de la demande</label>
                    <div className="inline-flex rounded-lg border border-gray-300 overflow-hidden">
                      <button type="button" onClick={() => setFormKind('site')}
                        className={`px-4 py-2 text-sm font-semibold ${formKind === 'site' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>
                        Remplacement site
                      </button>
                      <button type="button" onClick={() => setFormKind('dotation')}
                        className={`px-4 py-2 text-sm font-semibold border-l border-gray-300 ${formKind === 'dotation' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>
                        Dotation outillage (technicien)
                      </button>
                      <button type="button" onClick={() => setFormKind('component')}
                        className={`px-4 py-2 text-sm font-semibold border-l border-gray-300 ${formKind === 'component' ? 'bg-amber-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>
                        Composant GE (prélèvement)
                      </button>
                    </div>
                  </div>
                  <div className="mt-3">
                    {formKind === 'component' ? (
                      <>
                        <div className="hidden sm:grid grid-cols-[1fr_5.5rem_2rem] gap-2 mb-1 px-0.5">
                          <span className={labelCls}>Composant à prélever sur un GE retour</span>
                          <span className={`${labelCls} text-center`}>Quantité</span>
                          <span></span>
                        </div>
                        <ComponentLinesEditor lines={formComps} setLines={setFormComps} disabled={busy} inputCls={inputCls} taxonomy={taxonomy} items={items.filter((i) => i.active)} onAddOption={addTaxOption} />
                        <div className="text-[10px] text-gray-400 mt-1">Le générateur source sera désigné par le magasinier lors de la validation (article + référence de l'unité).</div>
                      </>
                    ) : (
                      <>
                        <div className="hidden sm:grid grid-cols-[1fr_5.5rem_2rem] gap-2 mb-1 px-0.5">
                          <span className={labelCls}>Article</span>
                          <span className={`${labelCls} text-center`}>Quantité</span>
                          <span></span>
                        </div>
                        <LinesEditor items={items.filter((i) => i.active)} lines={formLines} setLines={setFormLines} disabled={busy} />
                      </>
                    )}
                  </div>
                  {formKind === 'dotation' ? (
                    <div className="mt-3">
                      <label className={labelCls}>Agent à doter *</label>
                      <div className="inline-flex rounded-lg border border-gray-300 overflow-hidden mb-2">
                        <button type="button" onClick={() => setDotOther(false)}
                          className={`px-3 py-1.5 text-xs font-semibold ${!dotOther ? 'bg-violet-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>
                          Agent de l'app
                        </button>
                        <button type="button" onClick={() => setDotOther(true)}
                          className={`px-3 py-1.5 text-xs font-semibold border-l border-gray-300 ${dotOther ? 'bg-violet-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>
                          Autres agents (hors maintenance)
                        </button>
                      </div>
                      {dotOther ? (
                        <div className="grid sm:grid-cols-2 gap-2">
                          <input className={inputCls} placeholder="Nom complet de l'agent *" value={dotOtherName} onChange={(e) => setDotOtherName(e.target.value)} />
                          <input className={inputCls} placeholder="Fonction de l'agent * (ex. Logistique, HSE…)" value={dotOtherRole} onChange={(e) => setDotOtherRole(e.target.value)} />
                        </div>
                      ) : (
                        <ComboSelect className={inputCls}
                          options={agents.filter((a) => ['technician', 'field_supervisor'].includes(a.role))
                            .map((a) => ({ id: a.id, label: a.name, sub: a.roleLabel }))}
                          value={dotAgentId}
                          onChange={(v) => { setDotAgentId(v); const a = agents.find((x) => String(x.id) === String(v)); setDotAgentName(a?.name || ''); }}
                          placeholder="— Choisir le technicien / agent —" />
                      )}
                      <div className="text-[10px] text-gray-400 mt-1">Fiche de dotation (DT-) émise à la validation — imprimable et exportable en PDF.</div>
                    </div>
                  ) : (
                    <div className="mt-3">
                      <label className={labelCls}>Site(s) de destination — plusieurs possibles</label>
                      <div className="flex flex-wrap gap-1.5 mb-1.5">
                        {formSiteIds.map((sid) => {
                          const s = sitesBzv.find((x) => String(x.id) === String(sid));
                          return (
                            <span key={sid} className="inline-flex items-center gap-1 text-xs font-semibold bg-indigo-50 text-indigo-800 border border-indigo-200 rounded-full px-2.5 py-1">
                              {sid === DIVERS_SITE_ID ? DIVERS_SITE_LABEL : (s ? siteLabel(s) : sid)}
                              <button type="button" className="text-indigo-400 hover:text-indigo-800" onClick={() => setFormSiteIds(formSiteIds.filter((x) => x !== sid))}>×</button>
                            </span>
                          );
                        })}
                      </div>
                      <ComboSelect className={inputCls}
                        options={siteOptions.filter((o) => !formSiteIds.includes(o.id))}
                        value="" onChange={(v) => {
                          if (!v) return;
                          if (v === DIVERS_SITE_ID) { setFormSiteIds([DIVERS_SITE_ID]); return; }
                          const clean = formSiteIds.filter((x) => x !== DIVERS_SITE_ID);
                          if (!clean.includes(v)) setFormSiteIds([...clean, v]);
                        }}
                        placeholder="+ Ajouter un site (ou DIVERS SITES) —" />
                    </div>
                  )}
                  <div className="grid sm:grid-cols-2 gap-2 mt-3">
                    <div>
                      <label className={labelCls}>Motif de la demande</label>
                      <input className={inputCls} placeholder={formKind === 'dotation' ? 'Ex. dotation outillage réseau' : formKind === 'component' ? 'Ex. alternateur pour le GE de Mpila' : 'Ex. remplacement batterie défectueuse'} value={formReason} onChange={(e) => setFormReason(e.target.value)} />
                    </div>
                    <div>
                      <label className={labelCls}>N° SWO (optionnel)</label>
                      <input className={inputCls} placeholder="Ordre de travail / SWO" value={formSwo} onChange={(e) => setFormSwo(e.target.value)} />
                    </div>
                  </div>
                  <div className="mt-2">
                    <label className={labelCls}>Notes (optionnel)</label>
                    <input className={inputCls} placeholder="Précisions complémentaires…" value={formNotes} onChange={(e) => setFormNotes(e.target.value)} />
                  </div>
                  {!(onBehalf && isManager) && (
                    <div className="mt-3">
                      <label className={labelCls}>Votre signature * (reprise sur le bon à la validation)</label>
                      <SignBlock sigImg={formSigImg} setSigImg={setFormSigImg} sigName={formSigName} setSigName={setFormSigName} />
                    </div>
                  )}
                  <div className="flex gap-2 mt-3 justify-end">
                    <button className={btnGhost} onClick={() => setFormOpen(false)}>Annuler</button>
                    <button className={btnPrimary} onClick={submitRequest}
                      disabled={busy
                        || (formKind === 'dotation' && (dotOther ? (!dotOtherName.trim() || !dotOtherRole.trim()) : !dotAgentId))
                        || (formKind === 'component' && !formComps.some((l) => specComplete(l.spec, taxonomy) && Number(l.qty) >= 1))
                        || (formKind !== 'component' && !formLines.some((l) => l.itemId && Number(l.qty) >= 1))
                        || (onBehalf && !behalfName.trim())
                        || (!(onBehalf && isManager) && !formSigImg && !formSigName.trim())}>
                      Envoyer
                    </button>
                  </div>
                </div>
              )}

              {requests.length === 0 ? (
                <div className="text-center text-gray-400 py-12 text-sm">Aucune demande.</div>
              ) : (
                <div className="space-y-2">
                  {requests.map((r) => (
                    <div key={r.id} className="border border-gray-200 rounded-xl p-3.5 bg-white">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono font-bold text-sm text-indigo-800">{r.requestNumber}</span>
                        <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${STATUS_CLS[r.status] || STATUS_CLS.pending}`}>{STATUS_LABEL[r.status] || r.status}</span>
                        <span className="text-xs text-gray-400 ml-auto">{fmtDate(r.createdAt)}</span>
                      </div>
                      <div className="text-sm mt-1.5 text-gray-700">
                        <b>{r.requesterName}</b> <span className="text-gray-400">({REQUESTER_ROLE_LABEL[r.requesterRole] || r.requesterRole})</span>
                        {r.requestKind === 'dotation'
                          ? <> → <span className="inline-flex items-center gap-1 text-xs font-bold bg-violet-100 text-violet-800 border border-violet-200 rounded-full px-2 py-0.5">Dotation → {r.beneficiaryName || '—'}</span></>
                          : r.requestKind === 'component'
                            ? <> → <span className="inline-flex items-center gap-1 text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200 rounded-full px-2 py-0.5">Prélèvement composant</span>{r.siteName ? <> → <b>{r.siteName}</b></> : null}</>
                            : r.siteName ? <> → <b>{r.siteName}</b></> : null}
                      </div>
                      {(r.siteIds || []).length > 1 && (
                        <div className="text-[11px] text-indigo-600 mt-1">
                          Sites : {r.siteIds.map((sid) => { const s = sitesBzv.find((x) => String(x.id) === String(sid)); return s ? siteLabel(s) : sid; }).join(' · ')}
                        </div>
                      )}
                      <div className="text-xs text-gray-600 mt-1">
                        {r.requestKind === 'component'
                          ? (r.componentLines || []).map((l) => `${l.qty}× ${l.component}`).join(' · ') || <span className="text-gray-400">—</span>
                          : r.lines.map((l) => `${l.qty}× ${l.itemName}`).join(' · ')}
                      </div>
                      {r.reason ? <div className="text-xs text-gray-500 mt-1">Motif : {r.reason}</div> : null}
                      {r.swoNumber ? <div className="text-xs text-gray-500 mt-0.5">N° SWO : <b className="font-mono">{r.swoNumber}</b></div> : null}
                      {r.rejectReason ? <div className="text-xs text-rose-600 mt-1">Refus : {r.rejectReason}</div> : null}
                      {r.status === 'pending' && (
                        <div className="flex flex-wrap gap-2 mt-2.5">
                          {isManager ? (
                            <>
                              <button onClick={() => { setProcReq({ mode: 'issue', request: r }); setProcSources(r.requestKind === 'component' ? {} : Object.fromEntries((r.lines || []).map((l) => [l.id, smartSourceLoc(l)]))); setProcDate(''); setProcSigImg(''); setProcSigName(''); setProcSwo(r.swoNumber || ''); setProcBeneficiary(r.requestKind === 'dotation' ? (r.beneficiaryName || '') : (r.requesterName || '')); }}
                                className="text-xs bg-emerald-600 text-white px-3 py-1.5 rounded-lg font-semibold hover:bg-emerald-700 inline-flex items-center gap-1">
                                <Check size={13} /> {r.requestKind === 'dotation' ? 'Valider → fiche de dotation' : r.requestKind === 'component' ? 'Valider → bon de prélèvement' : 'Valider → bon de sortie'}
                              </button>
                              <button onClick={() => { setProcReq({ mode: 'reject', request: r }); setProcReason(''); }}
                                className="text-xs bg-rose-600 text-white px-3 py-1.5 rounded-lg font-semibold hover:bg-rose-700 inline-flex items-center gap-1">
                                <Ban size={13} /> Refuser
                              </button>
                            </>
                          ) : (
                            <button onClick={() => cancelRequest(r)} className="text-xs border border-gray-300 px-3 py-1.5 rounded-lg font-semibold hover:bg-gray-50">
                              Annuler ma demande
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ============ BONS ============ */}
          {tab === 'bons' && isManager && (
            <div>
              <div className="text-sm font-semibold text-gray-700 mb-3">Bons du magasin</div>
              <div className="mb-3 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wide text-gray-400 w-10 shrink-0">Vue</span>
                  <div className="inline-flex border border-gray-300 rounded-lg overflow-hidden">
                    {[['all', 'Tous'], ['dehors', 'Dehors']].map(([v, l], i) => (
                      <button key={v} onClick={() => setMvType(v)}
                        className={`px-3 py-1.5 text-xs font-semibold ${i ? 'border-l border-gray-300' : ''} ${mvType === v ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>
                        {l}
                      </button>
                    ))}
                  </div>
                  <select className="border border-gray-300 rounded-lg px-2 py-1.5 text-xs" value={mvLoc} onChange={(e) => setMvLoc(e.target.value)}>
                    <option value="all">Tous lieux</option>
                    <option value="entrepot">Entrepôt</option>
                    <option value="magasin">Magasin</option>
                  </select>
                  <input type="date" className="border border-gray-300 rounded-lg px-2 py-1.5 text-xs" value={mvFrom} onChange={(e) => setMvFrom(e.target.value)} />
                  <input type="date" className="border border-gray-300 rounded-lg px-2 py-1.5 text-xs" value={mvTo} onChange={(e) => setMvTo(e.target.value)} />
                  <div className="relative flex-1 min-w-[140px]">
                    <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input className="border border-gray-300 rounded-lg pl-8 pr-2 py-1.5 text-xs w-full" placeholder="N°, demandeur, site…"
                      value={mvQ} onChange={(e) => setMvQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && loadMovements()} />
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wide text-gray-400 w-10 shrink-0">Type</span>
                  <div className="flex border border-gray-300 rounded-lg overflow-x-auto max-w-full">
                    {[['exit', 'Sorties'], ['entry', 'Entrées'], ['return', 'Retours'], ['recovery', 'Récup.'], ['reinstatement', 'Réintég.'], ['client_return', 'Remises'], ['dotation', 'Dotations'], ['component', 'Prélèv.'], ['component_return', 'Retours prélèv.']].map(([v, l], i) => (
                      <button key={v} onClick={() => setMvType(v)}
                        className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap ${i ? 'border-l border-gray-300' : ''} ${mvType === v ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>
                        {l}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {movements.length === 0 ? (
                <div className="text-center text-gray-400 py-12 text-sm">Aucun bon.</div>
              ) : (
                <div className="space-y-2">
                  {movements.map((mv) => (
                    <div key={mv.id} className={`border rounded-xl p-3.5 ${mv.status === 'cancelled' ? 'border-gray-200 bg-gray-50 opacity-70' : 'border-gray-200 bg-white'}`}>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono font-bold text-sm text-indigo-800">{mv.number}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                          mv.type === 'exit' ? 'bg-orange-100 text-orange-900 border-orange-200'
                          : mv.type === 'entry' ? 'bg-emerald-100 text-emerald-900 border-emerald-200'
                          : mv.type === 'recovery' ? 'bg-sky-100 text-sky-900 border-sky-200'
                          : mv.type === 'reinstatement' ? 'bg-teal-100 text-teal-900 border-teal-200'
                          : mv.type === 'client_return' ? 'bg-purple-100 text-purple-900 border-purple-200'
                          : mv.type === 'dotation' ? 'bg-violet-100 text-violet-900 border-violet-200'
                          : mv.type === 'component' ? 'bg-amber-100 text-amber-900 border-amber-200'
                          : mv.type === 'component_return' ? 'bg-amber-100 text-amber-900 border-amber-200'
                          : 'bg-indigo-100 text-indigo-900 border-indigo-200'}`}>
                          {TYPE_LABEL[mv.type]}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${STATUS_CLS[mv.status] || ''}`}>{STATUS_LABEL[mv.status] || mv.status}</span>
                        <span className="text-xs text-gray-400 ml-auto">{fmtDate(mv.movementDate)} · {LOCATION_LABEL[mv.location]}</span>
                      </div>
                      <div className="text-xs text-gray-600 mt-1.5">
                        {mv.requesterName ? <><b>{mv.requesterName}</b>{mv.siteName ? ` → ${mv.siteName}` : ''} · </> : null}
                        {(mv.type === 'component' || mv.type === 'component_return')
                          ? (mv.componentLines || []).map((l) => `${l.qty}× ${l.component}${l.qtyReturned ? ` (ret. ${l.qtyReturned})` : ''} [${l.sourceItemName || '?'}${l.sourceRef ? ` · ${l.sourceRef}` : ''}${l.dest === 'stock' ? ' → stock' : l.destItemName ? ` → ${l.destItemName}` : ''}]`).join(' · ')
                          : mv.lines.map((l) => `${l.qty}× ${l.itemName}${l.qtyReturned ? ` (ret. ${l.qtyReturned})` : ''}${['recovery', 'reinstatement', 'client_return'].includes(mv.type) ? ` [${CONDITION_LABEL[l.condition] || 'Fonctionnel'}]` : ''}`).join(' · ')}
                      </div>
                      {mv.returnOfNumber ? <div className="text-[11px] text-gray-400 mt-0.5">Retour de {mv.returnOfNumber}</div> : null}
                      {(mv.smrNumber || mv.swoNumber || mv.agentName || mv.provenance || mv.beneficiary) && (
                        <div className="text-[11px] text-gray-500 mt-0.5 flex flex-wrap gap-x-3 gap-y-0.5">
                          {mv.type === 'entry' && mv.senderType ? <span>Expéditeur : <b>{mv.senderType === 'htc' ? 'Client HTC' : 'Fournisseur'}</b></span> : null}
                          {mv.smrNumber ? <span>N° SMR : <b className="font-mono">{mv.smrNumber}</b></span> : null}
                          {mv.swoNumber ? <span>N° SWO : <b className="font-mono">{mv.swoNumber}</b></span> : null}
                          {mv.beneficiary ? <span>{mv.type === 'dotation' ? 'Agent doté' : 'Bénéficiaire'} : <b>{mv.beneficiary}</b></span> : null}
                          {mv.createdByName ? <span>Magasinier : <b>{mv.createdByName}</b></span> : null}
                          {mv.agentName && mv.type !== 'entry' ? <span>Agent : <b>{mv.agentName}</b></span> : null}
                          {mv.provenance ? <span>Provenance : <b>{mv.provenance}</b></span> : null}
                        </div>
                      )}
                      <div className="flex flex-wrap gap-2 mt-2">
                        <button onClick={() => printBon(mv)} className="text-xs border border-gray-300 px-2.5 py-1.5 rounded-lg font-semibold hover:bg-gray-50 inline-flex items-center gap-1">
                          <Printer size={12} /> Imprimer
                        </button>
                        <button onClick={() => bonPdf(mv).catch(() => alert('Erreur lors de la génération du PDF.'))} className="text-xs border border-gray-300 px-2.5 py-1.5 rounded-lg font-semibold hover:bg-gray-50 inline-flex items-center gap-1">
                          <Download size={12} /> PDF
                        </button>
                        {(mv.type === 'exit' || mv.type === 'dotation' || mv.type === 'component') && (mv.status === 'issued' || mv.status === 'partial_return') && (
                          <button onClick={() => { setRetMv(mv); setRetLines({}); setRetDests(Object.fromEntries((mv.lines || []).map((l) => [l.id, ['entrepot', 'magasin'].includes(l.location) ? l.location : 'entrepot']))); setRetDate(''); setRetSigImg(''); setRetSigName(''); setRetAgent(mv.requesterName || ''); setRetProvenance(mv.siteName || ''); }}
                            className="text-xs bg-indigo-600 text-white px-2.5 py-1.5 rounded-lg font-semibold hover:bg-indigo-700 inline-flex items-center gap-1">
                            <RotateCcw size={12} /> Retour
                          </button>
                        )}
                        {mv.status !== 'cancelled' && (
                          <button onClick={() => cancelMovement(mv)} className="text-xs text-rose-600 border border-rose-200 px-2.5 py-1.5 rounded-lg font-semibold hover:bg-rose-50">
                            Annuler
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Zone dangereuse — réinitialisation complète (magasinier uniquement) */}
              {isManager && (
                <div className="mt-6 border border-rose-200 bg-rose-50/50 rounded-xl p-4">
                  <div className="text-xs font-bold uppercase tracking-wide text-rose-700 mb-1">Zone dangereuse</div>
                  <div className="text-xs text-rose-600/90 mb-3">
                    Efface TOUT le module : articles, demandes, bons (entrées, sorties, retours, récupérations)
                    et remet la numérotation à zéro. Réservé à la remise à blanc pour tests.
                  </div>
                  <button onClick={resetModule} disabled={busy}
                    className="text-xs bg-rose-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-rose-700 disabled:opacity-60 inline-flex items-center gap-2">
                    <Trash2 size={14} /> Tout réinitialiser
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ============ ARTICLES ============ */}
          {tab === 'articles' && isManager && (
            <div>
              <div className="border border-indigo-200 bg-indigo-50/40 rounded-xl p-4 mb-4">
                <div className="font-bold text-sm text-indigo-900 mb-1">{itemForm.id ? 'Modifier l’article' : 'Nouvel article'}</div>
                {!itemForm.id && (
                  <div className="text-[11px] text-indigo-700/80 mb-2">
                    La création déclare la <b>référence au catalogue</b>. Les quantités s'enregistrent ensuite par
                    <b> Bon d'entrée</b> (onglet Stock) ou <b>Bon de récupération</b>, avec leurs métadonnées.
                  </div>
                )}
                {itemForm.id ? (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
                    <input className={`${inputCls} sm:col-span-2`} placeholder="Désignation *" value={itemForm.name} onChange={(e) => setItemForm({ ...itemForm, name: e.target.value })} />
                    <select className={inputCls} value={itemForm.location} onChange={(e) => setItemForm({ ...itemForm, location: e.target.value })}>
                      <option value="entrepot">Entrepôt</option>
                      <option value="magasin">Magasin (Buffer)</option>
                    </select>
                    <input className={inputCls} placeholder="Unité (pièce…)" value={itemForm.unit} onChange={(e) => setItemForm({ ...itemForm, unit: e.target.value })} />
                    <input className={`${inputCls} sm:col-span-4`} placeholder="Notes (marque, référence…)" value={itemForm.notes} onChange={(e) => setItemForm({ ...itemForm, notes: e.target.value })} />
                  </div>
                ) : (
                  <div>
                    <ItemSpecPicker taxonomy={taxonomy} items={items} onAddOption={addTaxOption} disabled={busy} inputCls={inputCls}
                      value={itemSpec} onChange={setItemSpec} />
                    <div className="grid sm:grid-cols-[10rem_1fr] gap-2 mt-2">
                      <div>
                        <label className={labelCls}>Lieu déclaré</label>
                        <select className={inputCls} value={itemForm.location} onChange={(e) => setItemForm({ ...itemForm, location: e.target.value })}>
                          <option value="magasin">Magasin (Buffer)</option>
                          <option value="entrepot">Entrepôt</option>
                        </select>
                      </div>
                      <div>
                        <label className={labelCls}>Notes</label>
                        <input className={inputCls} placeholder="Notes (référence constructeur…)" value={itemForm.notes} onChange={(e) => setItemForm({ ...itemForm, notes: e.target.value })} />
                      </div>
                    </div>
                  </div>
                )}
                <div className="flex gap-2 mt-3 justify-end">
                  {itemForm.id && <button className={btnGhost} onClick={() => { setItemForm({ id: '', name: '', category: 'other', location: 'magasin', unit: 'pièce', notes: '' }); setItemSpec({ catId: '', subId: '', attrs: {} }); }}>Annuler</button>}
                  <button className={btnPrimary} onClick={saveItem} disabled={busy}>{itemForm.id ? 'Enregistrer' : 'Ajouter'}</button>
                </div>
              </div>
              <div className="space-y-1.5">
                {items.map((it) => (
                  <div key={it.id} className={`flex flex-wrap items-center gap-2 sm:gap-3 border rounded-lg px-3 py-2 text-sm ${it.active ? 'border-gray-200 bg-white' : 'border-gray-200 bg-gray-50 opacity-60'}`}>
                    <div className="flex-1 min-w-0">
                      <span className="font-semibold text-gray-800 break-words">{it.name}</span>
                      <span className="text-xs text-gray-400 ml-2">{it.subcategoryId ? `${specSub({ subId: it.subcategoryId }, taxonomy)?.label || ''} · ` : ''}{LOCATION_LABEL[it.location]} · {it.unit}</span>
                    </div>
                    <span className="text-xs font-bold text-indigo-700 whitespace-nowrap">stock {it.stock ?? 0}</span>
                    <button className="text-xs border border-gray-300 px-2 py-1 rounded hover:bg-gray-50"
                      onClick={() => setItemForm({ id: it.id, name: it.name, category: it.category, location: it.location, unit: it.unit, notes: it.notes || '' })}>
                      Modifier
                    </button>
                    {it.active ? (
                      <button className="text-xs text-rose-600 border border-rose-200 px-2 py-1 rounded hover:bg-rose-50"
                        onClick={async () => { if (window.confirm(`Désactiver « ${it.name} » ?`)) { await apiFetchJson(`/api/htc/items/${it.id}`, { method: 'DELETE' }).catch((e) => alert(e.message)); loadItems(); } }}>
                        Désactiver
                      </button>
                    ) : (
                      <button className="text-xs text-emerald-700 border border-emerald-200 px-2 py-1 rounded hover:bg-emerald-50"
                        onClick={async () => { await apiFetchJson(`/api/htc/items/${it.id}`, { method: 'PATCH', body: JSON.stringify({ active: true }) }).catch((e) => alert(e.message)); loadItems(); }}>
                        Réactiver
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ============ TAXONOMIE (référentiel catalogue, magasinier/admin) ============ */}
          {tab === 'taxonomie' && isManager && (
            <div>
              <div className="text-xs text-gray-500 mb-3">
                Référentiel du catalogue : <b>Catégorie → Sous-catégorie → Champs → Options</b>.
                La désignation d'un article se génère (sous-catégorie + valeurs des champs).
                Les options s'enrichissent aussi à la volée via « + Ajouter » dans les formulaires.
              </div>
              <div className="flex gap-2 mb-4">
                <input className={inputCls} placeholder="+ Nouvelle catégorie…" value={taxInputs.catNew || ''}
                  onChange={(e) => setTaxInputs({ ...taxInputs, catNew: e.target.value })} />
                <button className={btnPrimary} disabled={busy || !String(taxInputs.catNew || '').trim()}
                  onClick={async () => { await taxAction({ action: 'add_category', label: taxInputs.catNew.trim() }); setTaxInputs({ ...taxInputs, catNew: '' }); }}>
                  <Plus size={14} /> Ajouter
                </button>
              </div>
              {taxonomy.map((c) => (
                <div key={c.id} className={`border rounded-xl mb-3 ${c.active ? 'border-gray-200' : 'border-gray-200 bg-gray-50 opacity-60'}`}>
                  <div className="flex flex-wrap items-center gap-2 px-3 py-2 bg-indigo-50/60 rounded-t-xl border-b border-indigo-100">
                    <span className="font-bold text-sm text-indigo-900">{c.label}</span>
                    <button className="text-[11px] text-indigo-600 hover:underline" onClick={async () => { const v = window.prompt('Nouveau libellé :', c.label); if (v?.trim()) await taxAction({ action: 'rename', kind: 'category', id: c.id, label: v.trim() }); }}>Renommer</button>
                    <button className={`text-[11px] hover:underline ${c.active ? 'text-rose-600' : 'text-emerald-700'}`}
                      onClick={() => taxAction({ action: 'toggle', kind: 'category', id: c.id, active: !c.active })}>{c.active ? 'Désactiver' : 'Réactiver'}</button>
                    <span className="ml-auto flex items-center gap-1.5">
                      <input className="border border-gray-300 rounded-lg px-2 py-1 text-xs w-44" placeholder="+ Sous-catégorie…" value={taxInputs[`sub:${c.id}`] || ''}
                        onChange={(e) => setTaxInputs({ ...taxInputs, [`sub:${c.id}`]: e.target.value })} />
                      <select className="border border-gray-300 rounded-lg px-1.5 py-1 text-xs" value={taxInputs[`subunit:${c.id}`] || 'pièce'}
                        onChange={(e) => setTaxInputs({ ...taxInputs, [`subunit:${c.id}`]: e.target.value })}>
                        <option value="pièce">pièce</option><option value="mètre">mètre</option><option value="litre">litre</option><option value="kg">kg</option>
                      </select>
                      <button className="text-[11px] font-bold px-2 py-1 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50"
                        disabled={busy || !String(taxInputs[`sub:${c.id}`] || '').trim()}
                        onClick={async () => { await taxAction({ action: 'add_subcategory', categoryId: c.id, label: taxInputs[`sub:${c.id}`].trim(), unit: taxInputs[`subunit:${c.id}`] || 'pièce' }); setTaxInputs({ ...taxInputs, [`sub:${c.id}`]: '' }); }}>
                        Ajouter
                      </button>
                    </span>
                  </div>
                  <div className="p-3 space-y-3">
                    {(c.subcategories || []).map((s) => (
                      <div key={s.id} className={`border border-gray-100 rounded-lg p-2.5 ${s.active ? 'bg-white' : 'bg-gray-50 opacity-60'}`}>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="font-semibold text-xs text-gray-800">{s.label}</span>
                          <span className="text-[10px] text-gray-400">({s.unit})</span>
                          <button className="text-[11px] text-indigo-600 hover:underline" onClick={async () => { const v = window.prompt('Nouveau libellé :', s.label); if (v?.trim()) await taxAction({ action: 'rename', kind: 'subcategory', id: s.id, label: v.trim() }); }}>Renommer</button>
                          <button className={`text-[11px] hover:underline ${s.active ? 'text-rose-600' : 'text-emerald-700'}`}
                            onClick={() => taxAction({ action: 'toggle', kind: 'subcategory', id: s.id, active: !s.active })}>{s.active ? 'Désactiver' : 'Réactiver'}</button>
                        </div>
                        <div className="space-y-1.5 ml-2">
                          {(s.fields || []).map((f) => (
                            <div key={f.id} className={`${f.active ? '' : 'opacity-50'}`}>
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-[11px] font-bold text-gray-600">{f.label}{f.free ? ' <span className="text-gray-400 font-normal">(libre)</span>' : ''} :</span>
                                <button className="text-[10px] text-indigo-500 hover:underline" onClick={async () => { const v = window.prompt('Nouveau libellé :', f.label); if (v?.trim()) await taxAction({ action: 'rename', kind: 'field', id: f.id, label: v.trim() }); }}>renommer</button>
                                <button className={`text-[10px] hover:underline ${f.active ? 'text-rose-500' : 'text-emerald-700'}`}
                                  onClick={() => taxAction({ action: 'toggle', kind: 'field', id: f.id, active: !f.active })}>{f.active ? 'désactiver' : 'réactiver'}</button>
                              </div>
                              {!f.free && (
                                <div className="flex flex-wrap items-center gap-1 mt-1">
                                  {(f.options || []).map((o) => (
                                    <button key={o.id} title={o.active ? 'Cliquer pour désactiver' : 'Cliquer pour réactiver'}
                                      className={`text-[10px] px-1.5 py-0.5 rounded border ${o.active ? 'bg-gray-100 text-gray-700 border-gray-200 hover:border-rose-300 hover:text-rose-600' : 'bg-gray-50 text-gray-400 border-gray-100 line-through'}`}
                                      onClick={() => taxAction({ action: 'toggle', kind: 'option', id: o.id, active: !o.active })}>
                                      {o.value}
                                    </button>
                                  ))}
                                  <input className="border border-gray-200 rounded px-1.5 py-0.5 text-[10px] w-28" placeholder="+ option…"
                                    value={taxInputs[`opt:${f.id}`] || ''}
                                    onChange={(e) => setTaxInputs({ ...taxInputs, [`opt:${f.id}`]: e.target.value })}
                                    onKeyDown={async (e) => { if (e.key === 'Enter' && String(taxInputs[`opt:${f.id}`] || '').trim()) { await taxAction({ action: 'add_option', fieldId: f.id, value: taxInputs[`opt:${f.id}`].trim() }); setTaxInputs({ ...taxInputs, [`opt:${f.id}`]: '' }); } }} />
                                </div>
                              )}
                            </div>
                          ))}
                          <div className="flex items-center gap-1.5 mt-1">
                            <input className="border border-gray-200 rounded px-1.5 py-0.5 text-[10px] w-40" placeholder="+ Nouveau champ…"
                              value={taxInputs[`field:${s.id}`] || ''}
                              onChange={(e) => setTaxInputs({ ...taxInputs, [`field:${s.id}`]: e.target.value })}
                              onKeyDown={async (e) => { if (e.key === 'Enter' && String(taxInputs[`field:${s.id}`] || '').trim()) { await taxAction({ action: 'add_field', subcategoryId: s.id, label: taxInputs[`field:${s.id}`].trim() }); setTaxInputs({ ...taxInputs, [`field:${s.id}`]: '' }); } }} />
                            <span className="text-[9px] text-gray-400">Enter = ajouter (ex. « Marque », « Calibre »)</span>
                          </div>
                        </div>
                      </div>
                    ))}
                    {!(c.subcategories || []).length && <div className="text-[11px] text-gray-400">Aucune sous-catégorie.</div>}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'export' && (
            <div>
              <div className="text-xs text-gray-500 mb-4">
                {isManager
                  ? 'Export Excel (.xlsx) de toutes les demandes et de tous les bons du magasin.'
                  : 'Export Excel (.xlsx) de vos demandes et des bons émis à votre nom.'}
              </div>
              <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/60">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className={labelCls}>Données à exporter</label>
                    <select className={inputCls} value={expDs} onChange={(e) => setExpDs(e.target.value)}>
                      <option value="bons">Bons — matériel entré / sorti / retourné / récupéré{isManager ? ' / réintégré / remis' : ''}</option>
                      <option value="demandes">Demandes effectuées{isManager ? '' : ' (à mon nom)'}</option>
                    </select>
                  </div>
                  {expDs === 'bons' && (
                    <div>
                      <label className={labelCls}>Type de bon</label>
                      <select className={inputCls} value={expType} onChange={(e) => setExpType(e.target.value)}>
                        <option value="all">Tous les types</option>
                        <option value="entry">Entrées (BE)</option>
                        <option value="exit">Sorties (BS)</option>
                        <option value="dotation">Dotations (DT)</option>
                        <option value="return">Retours (BR)</option>
                        <option value="recovery">Récupérations (RC)</option>
                        {isManager && <option value="reinstatement">Réintégrations (RI)</option>}
                        {isManager && <option value="client_return">Remises client (RM)</option>}
                        <option value="component">Prélèvements composants (PC)</option>
                        <option value="component_return">Retours composants (PC)</option>
                      </select>
                    </div>
                  )}
                  <div>
                    <label className={labelCls}>Du</label>
                    <input type="date" className={inputCls} value={expFrom} onChange={(e) => setExpFrom(e.target.value)} />
                  </div>
                  <div>
                    <label className={labelCls}>Au</label>
                    <input type="date" className={inputCls} value={expTo} onChange={(e) => setExpTo(e.target.value)} />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between flex-wrap gap-2">
                  <div className="text-[11px] text-gray-400">
                    Colonnes : n° bon/demande, type, date, site, demandeur, article, quantités, état, SMR/SWO, bénéficiaire.
                  </div>
                  <button className={btnPrimary} disabled={expBusy} onClick={exportXlsx}>
                    <Download size={15} /> {expBusy ? 'Export…' : 'Exporter (.xlsx)'}
                  </button>
                </div>
              </div>
              {isManager && (
                <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/60 mt-3">
                  <div className="font-bold text-sm text-gray-700 mb-1">Import &amp; collage</div>
                  <div className="text-xs text-gray-500 mb-3">Import initial du catalogue ou réception en masse — fichier ou collage, une ligne par article.</div>
                  <button className={btnGhost} onClick={() => { setImportOpen(true); setImportResult(null); }}>
                    <Upload size={15} /> Ouvrir l'import
                  </button>
                </div>
              )}
            </div>
          )}
            </div>
          </div>
        </div>
      </div>

      {/* ====== Dialog traitement demande (valider/refuser) ====== */}
      {procReq && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-4 sm:p-5 max-h-[92vh] overflow-y-auto">
            <div className="font-bold text-base mb-2">
              {procReq.mode === 'issue'
                ? (procReq.request.requestKind === 'dotation' ? 'Valider → Fiche de dotation' : procReq.request.requestKind === 'component' ? 'Valider → Bon de prélèvement de composants' : 'Valider → Bon de sortie')
                : 'Refuser la demande'}
            </div>
            <div className="text-xs text-gray-500 mb-3">
              {procReq.request.requestNumber} · {procReq.request.requesterName} · {procReq.request.requestKind === 'component'
                ? (procReq.request.componentLines || []).map((l) => `${l.qty}× ${l.component}`).join(' · ')
                : procReq.request.lines.map((l) => `${l.qty}× ${l.itemName}`).join(' · ')}
              {procReq.request.requestKind === 'dotation' && <div className="mt-1 text-violet-700 font-semibold">Agent doté : {procReq.request.beneficiaryName}</div>}
            </div>
            {procReq.mode === 'issue' ? (
              <>
                {procReq.request.requestKind === 'component' && (
                  <div className="mb-3 border border-amber-200 bg-amber-50/50 rounded-xl p-3">
                    <label className={`${labelCls} text-amber-900`}>GE source + destination par composant *</label>
                    <div className="space-y-2 mt-1">
                      {(procReq.request.componentLines || []).map((cl) => {
                        const s = procSources[cl.id] || {};
                        const sDest = s.dest || 'mounted';
                        return (
                          <div key={cl.id} className="border border-amber-200/70 bg-white/70 rounded-lg p-2">
                            <div className="text-xs font-bold text-gray-700 mb-1.5">{cl.qty}× {cl.component}</div>
                            <div className="grid sm:grid-cols-[1.4fr_1fr] gap-2">
                              <ComboSelect className={inputCls}
                                options={geOptions}
                                value={s.itemId || ''}
                                onChange={(v) => setProcSources({ ...procSources, [cl.id]: { ...s, itemId: v } })}
                                placeholder="— GE source (article) —" />
                              <input className={inputCls} placeholder="Réf. unité (n° série…)" value={s.ref || ''}
                                onChange={(e) => setProcSources({ ...procSources, [cl.id]: { ...s, ref: e.target.value } })} />
                            </div>
                            <div className="grid sm:grid-cols-[1.4fr_1fr] gap-2 mt-1.5">
                              <select className={inputCls} value={sDest}
                                onChange={(e) => setProcSources({ ...procSources, [cl.id]: { ...s, dest: e.target.value } })}>
                                <option value="mounted">Monté sur un GE</option>
                                <option value="stock">→ Stock Entrepôt (pièce réutilisable)</option>
                              </select>
                              {sDest === 'mounted' ? (
                                <ComboSelect className={inputCls}
                                  options={geOptions}
                                  value={s.destItemId || ''}
                                  onChange={(v) => setProcSources({ ...procSources, [cl.id]: { ...s, destItemId: v } })}
                                  placeholder="— GE destinataire —" />
                              ) : (
                                <div className="text-[10px] text-stone-500 self-center">Entrée en stock disponible à l'Entrepôt — sortie ultérieure par BS.</div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
                {procReq.request.requestKind !== 'component' && (
                  <div className="mb-3 border border-indigo-200 bg-indigo-50/40 rounded-xl p-3">
                    <label className={`${labelCls} text-indigo-900`}>Lieu physique de sortie par article</label>
                    <div className="space-y-2 mt-1">
                      {(procReq.request.lines || []).map((l) => {
                        const it = items.find((x) => String(x.id) === String(l.itemId));
                        const chosen = procSources[l.id] || 'magasin';
                        const availChosen = it ? stockAtLocation(it, chosen) : 0;
                        const shortChosen = availChosen < Number(l.qty || 0);
                        return (
                          <div key={l.id} className="grid sm:grid-cols-[1.5fr_11rem] gap-2 items-center">
                            <div className="text-xs font-bold text-gray-700">{l.qty}× {l.itemName}
                              <div className="text-[10px] text-gray-400 font-normal">Dispo actuelle — Magasin : {it ? stockAtLocation(it, 'magasin') : '—'} · Entrepôt : {it ? stockAtLocation(it, 'entrepot') : '—'}</div>
                            </div>
                            <div>
                              <select className={`${inputCls} ${shortChosen ? 'border-rose-400 text-rose-700 bg-rose-50' : ''}`} value={chosen}
                                onChange={(e) => setProcSources({ ...procSources, [l.id]: e.target.value })}>
                                <option value="magasin">Magasin (Buffer) — neuf</option>
                                <option value="entrepot">Entrepôt — seconde main</option>
                              </select>
                              {shortChosen && <div className="text-[10px] font-semibold text-rose-600 mt-0.5">Couvre {availChosen}/{l.qty} — pénurie signalée</div>}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
                <label className="text-xs font-semibold text-gray-600">Date de sortie</label>
                <input type="date" className={`${inputCls} mb-3`} value={procDate} onChange={(e) => setProcDate(e.target.value)} />
                <label className={labelCls}>N° SWO (ordre de travail)</label>
                <input className={`${inputCls} mb-3`} placeholder="Ex. SWO-2026-045" value={procSwo} onChange={(e) => setProcSwo(e.target.value)} />
                <label className={labelCls}>Bénéficiaire — personne qui reçoit le matériel</label>
                <input className={`${inputCls} mb-3`} placeholder="Nom du bénéficiaire" value={procBeneficiary} onChange={(e) => setProcBeneficiary(e.target.value)} />
                {(procReq.request.signatureImage || procReq.request.signatureName) ? (
                  <div className="mb-3">
                    <label className={labelCls}>Signature du demandeur (fournie à la demande)</label>
                    <div className="border border-emerald-200 bg-emerald-50/50 rounded-lg p-2.5 inline-block">
                      {procReq.request.signatureImage
                        ? <img src={procReq.request.signatureImage} alt="signature" className="max-h-16" />
                        : <span className="font-bold text-emerald-800">{procReq.request.signatureName}</span>}
                    </div>
                    <div className="text-[10px] text-gray-400 mt-1">Sera reprise sur le bon — re-signature ci-dessous uniquement si besoin.</div>
                    <details className="mt-1">
                      <summary className="text-xs text-gray-500 cursor-pointer hover:text-gray-800">Re-signer (remplace la signature de la demande)</summary>
                      <div className="mt-2">
                        <SignBlock sigImg={procSigImg} setSigImg={setProcSigImg} sigName={procSigName} setSigName={setProcSigName} />
                      </div>
                    </details>
                  </div>
                ) : (
                  <>
                    <label className="text-xs font-semibold text-gray-600">Signature du demandeur</label>
                    <SignBlock sigImg={procSigImg} setSigImg={setProcSigImg} sigName={procSigName} setSigName={setProcSigName} />
                  </>
                )}
              </>
            ) : (
              <div>
                <label className={labelCls}>Motif du refus *</label>
                <input className={inputCls} placeholder="Ex. stock indisponible, demande hors périmètre…" value={procReason} onChange={(e) => setProcReason(e.target.value)} />
              </div>
            )}
            <div className="flex gap-2 mt-4 justify-end">
              <button className={btnGhost} onClick={() => setProcReq(null)}>Fermer</button>
              <button
                className={procReq.mode === 'issue' ? 'bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 font-semibold text-sm disabled:opacity-60' : 'bg-rose-600 text-white px-4 py-2 rounded-lg hover:bg-rose-700 font-semibold text-sm disabled:opacity-60'}
                disabled={busy
                  || (procReq.mode === 'issue' && !procReq.request.signatureImage && !procReq.request.signatureName && !procSigImg && !procSigName.trim())
                  || (procReq.mode === 'issue' && procReq.request.requestKind === 'component' && (procReq.request.componentLines || []).some((cl) => {
                    const s = procSources[cl.id] || {};
                    return !s.itemId || ((s.dest || 'mounted') === 'mounted' && !s.destItemId);
                  }))}
                onClick={() => processRequest(false)}>
                {procReq.mode === 'issue' ? 'Émettre le bon' : 'Refuser'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====== Dialog retour ====== */}
      {retMv && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-4 sm:p-5 max-h-[92vh] overflow-y-auto">
            <div className="font-bold text-base mb-1">{retMv.type === 'component' ? 'Retour de composants — ' : 'Retour matériel — '}{retMv.number}</div>
            <div className="text-xs text-gray-500 mb-3">Quantités retournées par ligne :</div>
            {(retMv.type === 'component' ? (retMv.componentLines || []).filter((l) => l.dest !== 'stock') : retMv.lines).map((l) => {
              const remaining = l.qty - (l.qtyReturned || 0);
              if (remaining <= 0) return null;
              return (
                <div key={l.id} className="flex items-center gap-2 mb-2 text-sm">
                  <input type="checkbox" checked={Number(retLines[l.id] || 0) > 0}
                    onChange={(e) => setRetLines({ ...retLines, [l.id]: e.target.checked ? remaining : 0 })} />
                  <span className="flex-1">{retMv.type === 'component' ? l.component : l.itemName}{retMv.type === 'component' && l.sourceItemName ? <span className="text-gray-400"> — {l.sourceItemName}{l.sourceRef ? ` · ${l.sourceRef}` : ''}</span> : null} <span className="text-gray-400">(reste {remaining})</span></span>
                  {retMv.type !== 'component' && (
                    <select className="w-44 border border-gray-300 rounded-lg px-1.5 py-1 text-xs" value={retDests[l.id] || 'entrepot'}
                      onChange={(e) => setRetDests({ ...retDests, [l.id]: e.target.value })}>
                      <option value="magasin">→ Magasin (jamais utilisé)</option>
                      <option value="entrepot">→ Entrepôt (utilisé)</option>
                    </select>
                  )}
                  <input type="number" min="0" max={remaining} className="w-20 border border-gray-300 rounded-lg px-2 py-1 text-sm text-center"
                    value={retLines[l.id] ?? 0}
                    onChange={(e) => setRetLines({ ...retLines, [l.id]: Math.min(remaining, Math.max(0, Number(e.target.value) || 0)) })} />
                </div>
              );
            })}
            <div className="grid sm:grid-cols-2 gap-2 mt-3 mb-3">
              <div>
                <label className={labelCls}>Agent (qui retourne)</label>
                <ComboSelect className={inputCls} options={agentOptions}
                  value={retAgent} onChange={setRetAgent} placeholder="— Choisir un agent —" />
              </div>
              <div>
                <label className={labelCls}>Provenance (Site / Client)</label>
                <input className={inputCls} value={retProvenance} onChange={(e) => setRetProvenance(e.target.value)} />
              </div>
            </div>
            <label className="text-xs font-semibold text-gray-600 block">Date de retour</label>
            <input type="date" className={`${inputCls} mb-3`} value={retDate} onChange={(e) => setRetDate(e.target.value)} />
            <label className="text-xs font-semibold text-gray-600 block">Signature</label>
            <SignBlock sigImg={retSigImg} setSigImg={setRetSigImg} sigName={retSigName} setSigName={setRetSigName} />
            <div className="flex gap-2 mt-4 justify-end">
              <button className={btnGhost} onClick={() => setRetMv(null)}>Fermer</button>
              <button className={btnPrimary} disabled={busy || (!retSigImg && !retSigName.trim()) || !Object.values(retLines).some((q) => Number(q) >= 1)} onClick={submitReturn}>
                Émettre le bon de retour
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====== Dialog bon de prélèvement de composants (PC) — direct magasinier ====== */}
      {pcOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl p-4 sm:p-5 max-h-[92vh] overflow-y-auto">
            <div className="font-bold text-base mb-1">Bon de prélèvement de composants (PC)</div>
            <div className="text-xs text-gray-500 mb-3">
              Pièces prélevées sur un <b>GE de l'Entrepôt</b> : montées sur un autre GE (en réparation ici ou fonctionnel sur site)
              ou rangées en stock Entrepôt comme pièces réutilisables. Le GE source reste une unité entière.
            </div>
            <div className="space-y-2">
              {pcLines.map((l, i) => (
                <div key={i} className="border border-gray-200 rounded-lg p-2.5 bg-gray-50/60">
                  <div className="grid sm:grid-cols-[1.5fr_1fr_4.5rem_2rem] gap-2 items-end">
                    <div>
                      <label className={labelCls}>GE source *</label>
                      <ComboSelect className={inputCls}
                        options={geOptions}
                        value={l.sourceItemId} onChange={(v) => setPcLines(pcLines.map((x, j) => (j === i ? { ...x, sourceItemId: v } : x)))}
                        placeholder="— GE source —" />
                    </div>
                    <div>
                      <label className={labelCls}>Réf. unité (n° série…)</label>
                      <input className={inputCls} placeholder="Ex. GE-MPILA-02" value={l.sourceRef}
                        onChange={(e) => setPcLines(pcLines.map((x, j) => (j === i ? { ...x, sourceRef: e.target.value } : x)))} disabled={busy} />
                    </div>
                    <div>
                      <label className={`${labelCls} text-center`}>Qté</label>
                      <input type="number" min="1" className={`${inputCls} text-center`} value={l.qty}
                        onChange={(e) => setPcLines(pcLines.map((x, j) => (j === i ? { ...x, qty: e.target.value } : x)))} disabled={busy} />
                    </div>
                    <button type="button" className="text-gray-400 hover:text-rose-500 font-bold text-lg disabled:opacity-40 pb-1"
                      onClick={() => setPcLines(pcLines.filter((_, j) => j !== i))} disabled={busy || pcLines.length <= 1}>×</button>
                  </div>
                  <div className="mt-2">
                    <ItemSpecPicker taxonomy={taxonomy} items={items} onAddOption={addTaxOption} disabled={busy} inputCls={inputCls}
                      value={l.spec} onChange={(spec) => setPcLines(pcLines.map((x, j) => (j === i ? { ...x, spec } : x)))} />
                  </div>
                  <div className="grid sm:grid-cols-[1.5fr_1fr] gap-2 items-end mt-2">
                    <div>
                      <label className={labelCls}>Destination du composant *</label>
                      <select className={inputCls} value={l.dest} disabled={busy}
                        onChange={(e) => setPcLines(pcLines.map((x, j) => (j === i ? { ...x, dest: e.target.value } : x)))}>
                        <option value="mounted">Monté sur un GE</option>
                        <option value="stock">→ Stock Entrepôt (pièce réutilisable)</option>
                      </select>
                    </div>
                    {l.dest === 'mounted' ? (
                      <div>
                        <label className={labelCls}>GE destinataire * + réf.</label>
                        <div className="flex gap-2">
                          <ComboSelect className={`${inputCls} flex-1`}
                            options={geOptions.filter((o) => String(o.id) !== String(l.sourceItemId))}
                            value={l.destItemId} onChange={(v) => setPcLines(pcLines.map((x, j) => (j === i ? { ...x, destItemId: v } : x)))}
                            placeholder="— GE destinataire —" />
                          <input className={`${inputCls} w-28`} placeholder="Réf. unité" value={l.destRef}
                            onChange={(e) => setPcLines(pcLines.map((x, j) => (j === i ? { ...x, destRef: e.target.value } : x)))} disabled={busy} />
                        </div>
                      </div>
                    ) : (
                      <div className="text-[10px] text-stone-500 self-center pb-2">Entrée en stock disponible à l'Entrepôt — sortie ultérieure par BS.</div>
                    )}
                  </div>
                </div>
              ))}
              <button type="button" onClick={() => setPcLines([...pcLines, pcBlankLine()])} disabled={busy}
                className="text-xs font-semibold text-indigo-700 hover:text-indigo-900 disabled:opacity-40">+ Ajouter un composant</button>
            </div>
            <div className="grid sm:grid-cols-2 gap-2 mt-3">
              <div>
                <label className={labelCls}>Site de destination (optionnel)</label>
                <ComboSelect className={inputCls} options={siteOptions} value={pcSite} onChange={setPcSite} placeholder="— Site où va la pièce —" />
              </div>
              <div>
                <label className={labelCls}>Receveur / bénéficiaire (optionnel)</label>
                <input className={inputCls} placeholder="Nom du technicien ou agent receveur" value={pcBeneficiary} onChange={(e) => setPcBeneficiary(e.target.value)} />
              </div>
              <div>
                <label className={labelCls}>Date</label>
                <input type="date" className={inputCls} value={pcDate} onChange={(e) => setPcDate(e.target.value)} />
              </div>
              <div>
                <label className={labelCls}>Motif</label>
                <input className={inputCls} placeholder="Ex. remplacement alternateur GE Mpila" value={pcReason} onChange={(e) => setPcReason(e.target.value)} />
              </div>
            </div>
            <div className="mt-3">
              <label className={labelCls}>Signature du magasinier *</label>
              <SignBlock sigImg={pcSigImg} setSigImg={setPcSigImg} sigName={pcSigName} setSigName={setPcSigName} />
            </div>
            <div className="flex gap-2 mt-4 justify-end">
              <button className={btnGhost} onClick={() => setPcOpen(false)}>Fermer</button>
              <button className={btnPrimary} disabled={busy || !pcLines.some((l) => l.sourceItemId && specComplete(l.spec, taxonomy) && Number(l.qty) >= 1 && (l.dest === 'stock' || (l.dest === 'mounted' && l.destItemId))) || (!pcSigImg && !pcSigName.trim())} onClick={submitPc}>
                Émettre le bon PC
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====== Dialog bon de récupération (retour terrain, jamais passé par le stock) ====== */}
      {recOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl p-4 sm:p-5 max-h-[92vh] overflow-y-auto">
            <div className="font-bold text-base mb-1">Bon de récupération — matériel ramené d'un site</div>
            <div className="text-xs text-gray-500 mb-3">Matériel n'ayant jamais transité par le stock STHIC. La condition détermine l'entrée en stock.</div>
            <RecoveryLinesEditor items={items.filter((i) => i.active)} lines={recLines} setLines={setRecLines} disabled={busy} inputCls={inputCls} initial={recInitial} taxonomy={taxonomy} onAddOption={addTaxOption} />
            <label className="flex items-center gap-2 text-sm mt-3 font-semibold text-gray-700">
              <input type="checkbox" checked={recInitial} onChange={(e) => setRecInitial(e.target.checked)} />
              Inventaire initial — stock déjà sur place, sans site d'origine
            </label>
            <div className="grid sm:grid-cols-2 gap-2 mt-2">
              <div>
                <label className={labelCls}>{recInitial ? 'Provenance (optionnel)' : 'Site de récupération *'}</label>
                {recInitial ? (
                  <input className={inputCls} placeholder="Inventaire initial" value={recOrigin} onChange={(e) => setRecOrigin(e.target.value)} />
                ) : (
                  <ComboSelect className={inputCls} options={siteOptions}
                    value={recSite} onChange={setRecSite} placeholder="— Choisir un site —" />
                )}
              </div>
              <div>
                <label className={labelCls}>Date de récupération</label>
                <input type="date" className={inputCls} value={recDate} onChange={(e) => setRecDate(e.target.value)} />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-2 mt-2">
              <div>
                <label className={labelCls}>{recInitial ? 'Constaté par (vous par défaut)' : 'Ramené par *'}</label>
                {(!recInitial && recReturnerRole !== 'htc_supervisor') || recInitial ? (
                  // Agents STHIC : choix dans la liste des comptes de l'app.
                  <ComboSelect className={inputCls}
                    options={recInitial ? agentOptions : agentOptionsByRole(recReturnerRole)}
                    value={recReturner} onChange={setRecReturner}
                    placeholder={recInitial ? '— Vous (magasinier) —' : '— Choisir un agent —'} />
                ) : (
                  // Superviseur Zonal HTC : personne côté client, saisie libre.
                  <input className={inputCls} placeholder="Nom de la personne qui ramène (HTC)" value={recReturner} onChange={(e) => setRecReturner(e.target.value)} />
                )}
              </div>
              {!recInitial && (
                <div>
                  <label className={labelCls}>Fonction</label>
                  <select className={inputCls} value={recReturnerRole} onChange={(e) => setRecReturnerRole(e.target.value)}>
                    <option value="technician">Technicien</option>
                    <option value="field_supervisor">Field Supervisor</option>
                    <option value="htc_supervisor">Superviseur Zonal HTC</option>
                  </select>
                </div>
              )}
            </div>
            <div className="mt-2">
              <label className={labelCls}>Motif / contexte</label>
              <input className={inputCls} placeholder="Ex. radiateur défectueux remplacé sur site" value={recReason} onChange={(e) => setRecReason(e.target.value)} />
            </div>
            <div className="mt-3">
              <label className={labelCls}>Signature *</label>
              <SignBlock sigImg={recSigImg} setSigImg={setRecSigImg} sigName={recSigName} setSigName={setRecSigName} />
            </div>
            <div className="flex gap-2 mt-4 justify-end">
              <button className={btnGhost} onClick={() => setRecOpen(false)}>Fermer</button>
              <button className="bg-sky-700 text-white px-4 py-2 rounded-lg hover:bg-sky-800 font-semibold text-sm disabled:opacity-60"
                disabled={busy || (!recSigImg && !recSigName.trim())} onClick={submitRecovery}>
                Émettre le bon de récupération
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====== Dialog transition Retour Site : réintégration / remise client HTC ====== */}
      {transOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-4 sm:p-5 max-h-[92vh] overflow-y-auto">
            <div className="font-bold text-base mb-1">
              {transOpen.mode === 'reinstatement' ? 'Réintégration — matériel réparé' : 'Remise au client HTC'}
            </div>
            <div className="text-xs text-gray-500 mb-3">
              {transOpen.mode === 'reinstatement'
                ? 'Le matériel réparé quitte la quarantaine de l\'Entrepôt et rejoint le stock disponible (RI-AAAA-NNNN).'
                : 'Le matériel non réparable est remis au client HTC — il sort définitivement du stock (RM-AAAA-NNNN).'}
            </div>
            <div className="mb-2">
              <label className={labelCls}>Article *</label>
              <ComboSelect className={inputCls} value={transItem} disabled={busy}
                onChange={(v) => {
                  setTransItem(v);
                  const it = items.find((i) => String(i.id) === String(v));
                  const cs = (transOpen.mode === 'reinstatement' ? ['defectueux', 'a_reparer'] : ['defectueux', 'a_reparer', 'hs'])
                    .filter((c) => Number(it?.siteCond?.[c] || 0) > 0);
                  setTransCond(cs[0] || '');
                  setTransQty(1);
                }}
                placeholder="— Choisir un article en quarantaine —"
                options={items.filter((i) => i.active && Number(i.stockSite) > 0)
                  .map((it) => ({ id: String(it.id), label: it.name, sub: `quarantaine ${it.stockSite}` }))} />
            </div>
            <div className="grid sm:grid-cols-2 gap-2 mb-2">
              <div>
                <label className={labelCls}>État d'origine *</label>
                <select className={inputCls} value={transCond} disabled={busy || !transItemObj}
                  onChange={(e) => { setTransCond(e.target.value); setTransQty(1); }}>
                  {transConds.length === 0 && <option value="">— aucune quarantaine —</option>}
                  {transConds.map((c) => (
                    <option key={c} value={c}>{CONDITION_LABEL[c]} — reste {transItemObj?.siteCond?.[c] || 0}</option>
                  ))}
                </select>
                {transOpen.mode === 'reinstatement' && (
                  <div className="text-[10px] text-gray-400 mt-1">Le HS n'est pas réparable → Remise client.</div>
                )}
              </div>
              <div>
                <label className={labelCls}>Quantité * {transItemObj ? `(max ${transRemaining})` : ''}</label>
                <input type="number" min="1" max={transRemaining || 1} className={`${inputCls} text-center`} value={transQty} disabled={busy || !transItemObj}
                  onChange={(e) => setTransQty(e.target.value)} />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-2 mb-2">
              <div>
                <label className={labelCls}>{transOpen.mode === 'reinstatement' ? 'Réparé par *' : 'Remis par *'}</label>
                <ComboSelect className={inputCls} options={agentOptions} disabled={busy}
                  value={transAgent} onChange={setTransAgent} placeholder="— Choisir un agent —" />
              </div>
              <div>
                {transOpen.mode === 'client_return' ? (
                  <>
                    <label className={labelCls}>Bénéficiaire</label>
                    <input className={inputCls} value={transBeneficiary} disabled={busy} onChange={(e) => setTransBeneficiary(e.target.value)} />
                  </>
                ) : (
                  <>
                    <label className={labelCls}>Date</label>
                    <input type="date" className={inputCls} value={transDate} disabled={busy} onChange={(e) => setTransDate(e.target.value)} />
                  </>
                )}
              </div>
            </div>
            {transOpen.mode === 'client_return' && (
              <div className="mb-2">
                <label className={labelCls}>Date</label>
                <input type="date" className={inputCls} value={transDate} disabled={busy} onChange={(e) => setTransDate(e.target.value)} />
              </div>
            )}
            {transOpen.mode === 'reinstatement' && (
              <div className="mb-2">
                <label className={labelCls}>Destination du stock réparé</label>
                <div className={`${inputCls} bg-gray-100 text-gray-600 font-semibold flex items-center`}>Entrepôt — seconde main</div>
                <div className="text-[10px] text-gray-400 mt-0.5">Le réparé reste à l'Entrepôt (jamais réintégré au Magasin) jusqu'à sa remise en service sur site via une sortie.</div>
              </div>
            )}
            <div className="mb-2">
              <label className={labelCls}>{transOpen.mode === 'reinstatement' ? 'Motif / réparation effectuée' : 'Motif / référence HTC'}</label>
              <input className={inputCls} placeholder={transOpen.mode === 'reinstatement' ? 'Ex. radiateur réparé au sein de l\'atelier' : 'Ex. restitution au client pour son warehouse central'} value={transReason} disabled={busy} onChange={(e) => setTransReason(e.target.value)} />
            </div>
            <div className="mt-3">
              <label className={labelCls}>Signature *</label>
              <SignBlock sigImg={transSigImg} setSigImg={setTransSigImg} sigName={transSigName} setSigName={setTransSigName} />
            </div>
            <div className="flex gap-2 mt-4 justify-end">
              <button className={btnGhost} onClick={() => setTransOpen(null)}>Fermer</button>
              <button
                className={`${transOpen.mode === 'reinstatement' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-purple-600 hover:bg-purple-700'} text-white px-4 py-2 rounded-lg font-semibold text-sm disabled:opacity-60`}
                disabled={busy || !transItemObj || !transCond || (!transSigImg && !transSigName.trim())}
                onClick={submitTransition}>
                {transOpen.mode === 'reinstatement' ? 'Émettre le bon de réintégration' : 'Émettre le bon de remise'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====== Dialog import inventaire initial ====== */}
      {importOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl p-4 sm:p-5 max-h-[92vh] overflow-y-auto">
            <div className="font-bold text-base mb-2">Import &amp; collage d'articles</div>
            <div className="inline-flex rounded-lg border border-gray-200 overflow-hidden text-[11px] font-bold mb-3">
              <button type="button" onClick={() => setImportMode('initial')}
                className={`px-3 py-1.5 ${importMode === 'initial' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-500 hover:bg-gray-50'}`}>
                Inventaire initial
              </button>
              <button type="button" onClick={() => setImportMode('reception')}
                className={`px-3 py-1.5 border-l border-gray-200 ${importMode === 'reception' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-500 hover:bg-gray-50'}`}>
                Réception courante
              </button>
            </div>
            <div className="text-xs text-gray-500 mb-3">
              {importMode === 'initial'
                ? 'Matériel déjà sur place avant l\'app — saisi une fois, sans site d\'origine (case « Inventaire initial » pré-cochée au Bon de récupération).'
                : 'Ajout en masse : réception client/fournisseur (→ Bon d\'entrée) ou récupération depuis un site (→ Bon de récupération avec site à choisir).'}
              <br />
              Fichier ou collage — une ligne par article, colonnes séparées par TAB ou « ; » :<br />
              <code className="bg-gray-100 px-1.5 py-0.5 rounded">Désignation ; Lieu ; Quantité ; Condition ; Notes</code>
              <span className="block mt-1">
                Lieu : <b>entrepot</b> | <b>magasin</b> (variantes tolérées : « Magasin Buffer Stock », « Entrepôt »…)
                · Condition : fonctionnel | defectueux | a_reparer | hs — vide ou « Nouveau » = fonctionnel
              </span>
            </div>
            {importResult ? (
              <div className="border border-emerald-300 bg-emerald-50 rounded-xl p-4">
                <div className="font-bold text-sm text-emerald-900 mb-2">Catalogue importé ✓</div>
                <div className="text-xs text-emerald-800 space-y-1">
                  <div>Articles créés au catalogue : <b>{importResult.itemsCreated}</b> · déjà existants : <b>{importResult.itemsMatched}</b></div>
                  <div>Enregistrez maintenant les quantités via le canal prévu — <b>Bon d'entrée</b> (fonctionnels) ou <b>Bon de récupération</b> (non-fonctionnels), pré-remplis depuis l'import :</div>
                </div>
                <div className="flex flex-wrap gap-2 mt-3 justify-end">
                  {importResult.rows?.some((r) => r.condition === 'fonctionnel') && (
                    <button className={btnPrimary} onClick={() => {
                      setEntryLines(importResult.rows.filter((r) => r.condition === 'fonctionnel').map((r) => ({ mode: 'existing', itemId: r.itemId, qty: r.qty, location: r.location || 'entrepot', spec: { catId: '', subId: '', attrs: {} }, newLocation: 'entrepot' })));
                      setImportOpen(false); setImportResult(null); setEntryOpen(true);
                    }}>
                      → Bon d'entrée ({importResult.rows.filter((r) => r.condition === 'fonctionnel').length} ligne(s))
                    </button>
                  )}
                  {importResult.rows?.some((r) => r.condition !== 'fonctionnel') && (
                    <button className="bg-sky-700 text-white px-4 py-2 rounded-lg hover:bg-sky-800 font-semibold text-sm disabled:opacity-60 inline-flex items-center gap-2" onClick={() => {
                      setRecLines(importResult.rows.filter((r) => r.condition !== 'fonctionnel')
                        .map((r) => ({ mode: 'existing', itemId: r.itemId, qty: r.qty, condition: r.condition, location: r.location || 'entrepot', spec: { catId: '', subId: '', attrs: {} }, newLocation: r.location })));
                      setRecInitial(importMode === 'initial'); setImportOpen(false); setImportResult(null); setRecOpen(true);
                    }}>
                      → Bon de récupération ({importResult.rows.filter((r) => r.condition !== 'fonctionnel').length} ligne(s))
                    </button>
                  )}
                  <button className={btnGhost} onClick={() => { setImportOpen(false); setImportResult(null); }}>Fermer</button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3 mb-3">
                  <label className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 font-semibold text-sm inline-flex items-center gap-2 cursor-pointer">
                    <Upload size={15} /> Choisir un fichier
                    <input type="file" accept=".xlsx,.xls,.csv" className="hidden" onChange={handleImportFile} />
                  </label>
                  <span className="text-[11px] text-gray-400">.xlsx · .xls · .csv — 1ʳᵉ feuille utilisée</span>
                </div>
                <div className="text-[11px] font-bold uppercase tracking-wide text-gray-400 mb-1">…ou collez le tableau ci-dessous</div>
                <textarea
                  className={`${inputCls} font-mono text-xs h-40`}
                  placeholder={'Batterie Leoch 12V 100AH;entrepot;6\nGave Switch 125A;Magasin Buffer Stock;2;Nouveau\nRadiateur 30 KVA Yanmar;magasin;1;defectueux;remplacé CBBZ0090'}
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                />
                {parsedImport.length > 0 && (
                  <div className="mt-3 border border-gray-200 rounded-lg overflow-auto max-h-80">
                    <table className="w-full text-xs">
                      <thead className="bg-gray-50 sticky top-0">
                        <tr className="text-left text-gray-500">
                          <th className="px-2 py-1.5">Désignation</th><th className="px-2 py-1.5">Lieu</th>
                          <th className="px-2 py-1.5">Qté</th><th className="px-2 py-1.5">Condition</th><th className="px-2 py-1.5">Statut</th>
                        </tr>
                      </thead>
                      <tbody>
                        {parsedImport.map((r, i) => (
                          <tr key={i} className={r.err ? 'bg-rose-50 text-rose-700' : 'text-gray-700'}>
                            <td className="px-2 py-1">{r.name || '—'}</td>
                            <td className="px-2 py-1">{LOCATION_LABEL[r.location] || '—'}</td>
                            <td className="px-2 py-1">{r.qty}</td>
                            <td className="px-2 py-1">{CONDITION_LABEL[r.condition]}</td>
                            <td className="px-2 py-1">{r.err || '✓'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                <div className="mt-3 text-[11px] text-gray-500">
                  L'import crée le <b>catalogue</b> (aucun bon émis). Les quantités servent ensuite à
                  <b> pré-remplir</b> un Bon d'entrée ou un Bon de récupération.
                </div>
                <div className="flex gap-2 mt-4 justify-end">
                  <button className={btnGhost} onClick={() => { setImportOpen(false); setImportText(''); }}>Fermer</button>
                  <button className={btnPrimary}
                    disabled={busy || !parsedImport.length || parsedImport.some((r) => r.err) || !parsedImport.some((r) => r.qty > 0)}
                    onClick={submitImport}>
                    Importer ({parsedImport.filter((r) => !r.err && r.qty > 0).length} ligne(s))
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ====== Dialog bon d'entrée ====== */}
      {entryOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-4 sm:p-5 max-h-[92vh] overflow-y-auto">
            <div className="font-bold text-base mb-3">Bon d'entrée — réception matériel</div>
            <div className="hidden sm:grid grid-cols-[1fr_5.5rem_2rem] gap-2 mb-1 px-0.5">
              <span className={labelCls}>Article</span>
              <span className={`${labelCls} text-center`}>Quantité</span>
              <span></span>
            </div>
            <EntryLinesEditor items={items.filter((i) => i.active)} lines={entryLines} setLines={setEntryLines} disabled={busy} inputCls={inputCls} taxonomy={taxonomy} onAddOption={addTaxOption} />
            <div className="grid sm:grid-cols-2 gap-2 mt-3">
              <div>
                <label className={labelCls}>Expéditeur *</label>
                <select className={inputCls} value={entrySenderType} onChange={(e) => setEntrySenderType(e.target.value)}>
                  <option value="htc">Client HTC</option>
                  <option value="supplier">Fournisseur divers</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Nom de l'expéditeur</label>
                <input className={inputCls} placeholder={entrySenderType === 'htc' ? 'Ex. HTC Congo — warehouse' : 'Ex. Nom du fournisseur'} value={entrySupplier} onChange={(e) => setEntrySupplier(e.target.value)} />
              </div>
              <div>
                <label className={labelCls}>Fonction du client</label>
                <select className={inputCls} value={entrySenderRole} onChange={(e) => setEntrySenderRole(e.target.value)}>
                  <option value="htc_logistician">Logisticien HTC</option>
                  <option value="htc_supervisor">Superviseur Zonal HTC</option>
                  <option value="resp_ingenierie">Responsable Ingénierie</option>
                  <option value="service_ingenierie">Service Ingénierie</option>
                  <option value="resp_projets">Responsable Projets</option>
                  <option value="directeur_operations">Directeur des Opérations</option>
                  <option value="directeur_performance">Directeur Performance</option>
                  <option value="field_supervisor">Field Supervisor</option>
                  <option value="technician">Technicien</option>
                  <option value="supplier_agent">Agent fournisseur</option>
                  <option value="warehouse">Magasinier</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>N° SMR (bon de sortie de l'expéditeur)</label>
                <input className={inputCls} placeholder="Ex. SMR-2026-078" value={entrySmr} onChange={(e) => setEntrySmr(e.target.value)} />
              </div>
              <div>
                <label className={labelCls}>Bénéficiaire</label>
                <input className={inputCls} value={entryBeneficiary} onChange={(e) => setEntryBeneficiary(e.target.value)} />
              </div>
              <div>
                <label className={labelCls}>Date d'entrée</label>
                <input type="date" className={inputCls} value={entryDate} onChange={(e) => setEntryDate(e.target.value)} />
              </div>
            </div>
            <div className="mt-2">
              <label className={labelCls}>Motif / référence</label>
              <input className={inputCls} placeholder="BL, livraison HTC…" value={entryReason} onChange={(e) => setEntryReason(e.target.value)} />
            </div>
            <div className="flex gap-2 mt-3 justify-end">
              <button className={btnGhost} onClick={() => setEntryOpen(false)}>Fermer</button>
              <button className={btnPrimary} disabled={busy} onClick={submitEntry}>Émettre le bon d'entrée</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HtcWarehouseModal;
