-- Prélèvement composants structuré : le composant devient un article catalogue
-- (item_id + spec), avec destination par ligne : 'mounted' (monté sur un GE,
-- dest_item_*) ou 'stock' (entrée en stock Entrepôt via une movement_line).
ALTER TABLE htc_component_lines ADD COLUMN item_id TEXT NOT NULL DEFAULT '';
ALTER TABLE htc_component_lines ADD COLUMN spec TEXT NOT NULL DEFAULT '{}';
ALTER TABLE htc_component_lines ADD COLUMN dest TEXT NOT NULL DEFAULT '';
ALTER TABLE htc_component_lines ADD COLUMN dest_item_id TEXT NOT NULL DEFAULT '';
ALTER TABLE htc_component_lines ADD COLUMN dest_item_name TEXT NOT NULL DEFAULT '';
ALTER TABLE htc_component_lines ADD COLUMN dest_ref TEXT NOT NULL DEFAULT '';
