-- PokeAPI/pokeapi@b5b860c21d16c158c53cf5a26bc576fac17ea1e9: item_pockets.csv, item_pocket_names.csv
BEGIN TRANSACTION;

CREATE TABLE IF NOT EXISTS pokedex_item_pockets (
  id INTEGER PRIMARY KEY,
  slug TEXT NOT NULL,
  name_ja_jp_hrkt TEXT,
  name_ja_jp_roma TEXT,
  name_ko_kr TEXT,
  name_zh_tw_hant TEXT,
  name_fr_fr TEXT,
  name_de_de TEXT,
  name_es_es TEXT,
  name_it_it TEXT,
  name_en_us TEXT,
  name_cs_cz TEXT,
  name_ja_jp TEXT,
  name_zh_cn_hans TEXT,
  name_pt_br TEXT,
  name_es_mx TEXT
);

-- Preserve existing rows when initialization is repeated.
INSERT INTO pokedex_item_pockets (
  id,
  slug,
  name_ja_jp_hrkt,
  name_ja_jp_roma,
  name_ko_kr,
  name_zh_tw_hant,
  name_fr_fr,
  name_de_de,
  name_es_es,
  name_it_it,
  name_en_us,
  name_cs_cz,
  name_ja_jp,
  name_zh_cn_hans,
  name_pt_br,
  name_es_mx
) VALUES
  (1, 'misc', NULL, NULL, NULL, '道具', 'Objets', NULL, 'Objetos', NULL, 'Items', NULL, NULL, '道具', NULL, 'Objetos'),
  (2, 'medicine', NULL, NULL, NULL, '回復道具', 'Médicaments', NULL, 'Medicinas', NULL, 'Medicine', NULL, NULL, '回复道具', NULL, 'Medicinas'),
  (3, 'pokeballs', NULL, NULL, NULL, '精靈球', 'Balls', NULL, 'Bolas', NULL, 'Poké Balls', NULL, NULL, '精灵球', NULL, 'Bolas'),
  (4, 'machines', NULL, NULL, NULL, '招式及秘傳學習器', 'CT & CS', NULL, 'MT y MO', NULL, 'TMs and HMs', NULL, NULL, '招式及秘传学习器', NULL, 'MT y MO'),
  (5, 'berries', NULL, NULL, NULL, '樹果', 'Baies', NULL, 'Bayas', NULL, 'Berries', NULL, NULL, '树果', NULL, 'Bayas'),
  (6, 'mail', NULL, NULL, NULL, '郵件', 'Lettres', NULL, 'Correo', NULL, 'Mail', NULL, NULL, '邮件', NULL, 'Correo'),
  (7, 'battle', NULL, NULL, NULL, '戰鬥道具', 'Objets de combat', NULL, 'Objetos de combate', NULL, 'Battle Items', NULL, NULL, '战斗道具', NULL, 'Objetos de combate'),
  (8, 'key', NULL, NULL, NULL, '重要物品', 'Objets rares', NULL, 'Objetos clave', NULL, 'Key Items', NULL, NULL, '重要物品', NULL, 'Objetos clave')
ON CONFLICT(id) DO NOTHING;

CREATE UNIQUE INDEX IF NOT EXISTS idx_pokedex_item_pockets_slug ON pokedex_item_pockets(slug);

COMMIT;
