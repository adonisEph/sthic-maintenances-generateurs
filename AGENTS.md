# Notes projet

## Version bump — 3 emplacements obligatoires

À chaque release, incrémenter LES TROIS :

1. `src/App.jsx` → `const APP_VERSION = 'x.y.z'` (version affichée dans l'UI)
2. `public/app-version.json` → `{"version":"x.y.z"}` (détection de mise à jour côté client, fetch no-store)
3. `public/sw.js` → `const CACHE = 'gmga-pwa-vNNN'` (bust du cache PWA — incrémenter NNN)

`package.json` n'est PAS maintenu pour la version (dérive connue).

## Déploiement

Push sur `main` → build+deploy automatique Cloudflare Pages (`sthic-maintenances-generateurs.pages.dev`). Vérifications locales : `node --check` (Functions), `npx esbuild --loader:.jsx=jsx` (composants), `npm run build`.

## D1

Base : `sthic-maintenances-generateurs-db` (via `npx wrangler d1 execute sthic-maintenances-generateurs-db --remote --command "..."`).

## Agent Excel (Historique GE)

Auth par clé `X-Api-Key` = variable d'env `GE_AGENT_API_KEY` (Pages → Settings → Environment variables → Secret). Endpoints : `POST /api/ge-history/events`, `PATCH/DELETE /api/ge-history/events/{id}`.

## HTC Magasin — modèle métier cible (validé par le métier, 2026)

Politique des centres de stockage :

- **Magasin (Buffer)** = stock distribuable. Entrées de matériel NEUF (toujours), retours site FONCTIONNELS, réintégrations après réparation. Les lignes portent `item_condition` : `neuf` = jamais sorti, `fonctionnel` = occasion bon état.
- **Entrepôt** = quarantaine Retour Site. Tout matériel récupéré non-fonctionnel (defectueux/a_reparer/hs) y est stocké. Les sorties peuvent exceptionnellement puiser dans l'Entrepôt si occasion bon état présente.
- Sorties : le magasinier choisit lieu + seau (neuf/occasion) ligne par ligne à la validation.
- Retours de bons de sortie : la ligne hérite l'état (item_condition) de la ligne de sortie d'origine.
- Un même matériel = UNE seule fiche catalogue (anti-doublon strict par désignation, tous flux).
- Compteurs par article : neuf / occasion par lieu + seaux quarantaine (defectueux, a_reparer, hs).

Migration production associée : entrées et sorties historiques → item_condition 'neuf' ; lignes entrée/sortie serviceables relocalisées entrepot→magasin ; fusion doublon « Batterie GE 12V 80AH » (63a06cd6 → 13947365).

## Piège Windows : esbuild --outfile=nul crée un fichier `nul` littéral

Pour les vérifications JSX, ne PAS utiliser `--outfile=nul` (crée un fichier parasite qui bloque `git add`). Utiliser `npx esbuild --loader:.jsx=jsx --bundle=false --outfile=%TEMP%\esbuild-check-out.js` puis supprimer, ou simplement `npm run build` qui couvre tout.
