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

## Modèle métier — Magasin & Stocks HTC

Deux univers de stock à sens unique (techniquement 2 lieux physiques : `magasin` et `entrepot` ; « Retour Site » est une zone **dans** l'Entrepôt, pas un 3e lieu) :

- **Magasin (Buffer) = univers du NEUF.** Tout matériel neuf y entre (BE) ; les sorties vers sites puisent dedans. Flux à sens unique : le matériel sorti ne revient **jamais** au Magasin.
- **Entrepôt = univers SECONDE MAIN.** Reçoit tout retour de site (RC) — que le matériel ait transité par le Magasin avant ou qu'il revienne directement de site (ex. batteries GE 12V 80AH). Le réparé **reste à l'Entrepôt** (jamais réintégré au Magasin) jusqu'à sa remise en service via une sortie depuis l'Entrepôt. Le déclassé/défectueux part en `client_return`. Prélèvements de pièces sur les GEs stockés à l'Entrepôt (workflow inchangé).
- **Conséquence clé** : le lieu suffit à distinguer neuf/occasion — Magasin = neuf par construction, Entrepôt = seconde main. Pas de seau condition neuf/occasion dans les compteurs.
- **UI** : l'onglet « Entrepôt » affiche **tout** le contenu physique (stock dispo + quarantaine badgée « Retour Site » avec actions Réintégrer/Remise) ; il n'y a **pas** d'onglet Retour Site — la zone est une vue/badge dans l'Entrepôt.

## Catalogue — taxonomie (Catégorie > Sous-catégorie > Champs > Options)

- Tables : `htc_tax_categories`, `htc_tax_subcategories`, `htc_tax_fields` (flag `free` = saisie libre), `htc_tax_options`. Migration `0040_htc_taxonomy.sql` + seed depuis `docs/htc-taxonomy.json` (source de la structure initiale — la base fait foi ensuite).
- Désignation article **générée** = `label sous-catégorie + valeurs des champs` (ordre des champs). `htc_items.subcategory_id` + `attrs` (JSON fieldId→valeur) ; `unit` héritée de la sous-catégorie. Anti-doublon par nom généré.
- `GET/POST /api/htc/taxonomy` : `add_option` ouvert à tous les utilisateurs du module (« + Ajouter » dans les selects) ; `add_category/subcategory/field`, `rename`, `toggle` réservés au magasinier/admin. `?all=1` inclut les inactifs (manager).
- `htcResolveNewItem(env, ni)` dans `_utils.js` résout `{subcategoryId, attrs}` ou `name` libre → utilisé par items POST, entrées, récupérations.

Règles implémentées :

- Anti-doublon strict **par désignation seule** sur les 4 flux de création d'articles (entrée BE, récupération RC, création manuelle, import en masse) — une désignation = une seule fiche catalogue, le lieu physique vit sur les lignes de bons.
- Récupérations (RC) → `entrepot` pour toutes les conditions, sauf mode « Inventaire initial » (choix du lieu autorisé en `fonctionnel`).
- Réintégration (RI) → destination verrouillée `entrepot` (backend + UI figée).
- Entrées (BE) → défaut `magasin` ; `entrepot` possible en exception (matériel volumineux : groupes, radiateurs).
- Validation de sortie → source par ligne, défaut Magasin si son stock couvre la quantité, sinon Entrepôt ; avertissement rouge si le lieu choisi ne couvre pas.
- Retours de bons de sortie (BR) → destination par ligne : « → Magasin (jamais utilisé) » ou « → Entrepôt (utilisé) ».
- Exception confirmée : du matériel NEUF peut entrer directement à l'Entrepôt (volumineux) — l'UI propose Magasin d'abord mais ne bloque pas Entrepôt.

Piège Windows : `npx esbuild ... > nul` crée un fichier `nul` réel qui bloque `git add -A` — le supprimer avant tout stage.
