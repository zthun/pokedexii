-- PokeAPI/pokeapi@b5b860c21d16c158c53cf5a26bc576fac17ea1e9: types.csv, type_names.csv
BEGIN TRANSACTION;

CREATE TABLE IF NOT EXISTS pokedex_types (
  id INTEGER PRIMARY KEY,
  slug TEXT NOT NULL,
  artwork TEXT NOT NULL,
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
INSERT INTO pokedex_types (
  id,
  slug,
  artwork,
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
  (1, 'normal', '/images/types/normal.png', 'ノーマル', NULL, '노말', '一般', 'Normal', 'Normal', 'Normal', 'Normale', 'Normal', NULL, 'ノーマル', '一般', NULL, 'Normal'),
  (2, 'fighting', '/images/types/fighting.png', 'かくとう', NULL, '격투', '格鬥', 'Combat', 'Kampf', 'Lucha', 'Lotta', 'Fighting', NULL, 'かくとう', '格斗', NULL, 'Pelea'),
  (3, 'flying', '/images/types/flying.png', 'ひこう', NULL, '비행', '飛行', 'Vol', 'Flug', 'Volador', 'Volante', 'Flying', NULL, 'ひこう', '飞行', NULL, 'Volador'),
  (4, 'poison', '/images/types/poison.png', 'どく', NULL, '독', '毒', 'Poison', 'Gift', 'Veneno', 'Veleno', 'Poison', NULL, 'どく', '毒', NULL, 'Veneno'),
  (5, 'ground', '/images/types/ground.png', 'じめん', NULL, '땅', '地面', 'Sol', 'Boden', 'Tierra', 'Terra', 'Ground', NULL, 'じめん', '地面', NULL, 'Tierra'),
  (6, 'rock', '/images/types/rock.png', 'いわ', NULL, '바위', '岩石', 'Roche', 'Gestein', 'Roca', 'Roccia', 'Rock', NULL, 'いわ', '岩石', NULL, 'Roca'),
  (7, 'bug', '/images/types/bug.png', 'むし', NULL, '벌레', '蟲', 'Insecte', 'Käfer', 'Bicho', 'Coleottero', 'Bug', NULL, 'むし', '虫', NULL, 'Insecto'),
  (8, 'ghost', '/images/types/ghost.png', 'ゴースト', NULL, '고스트', '幽靈', 'Spectre', 'Geist', 'Fantasma', 'Spettro', 'Ghost', NULL, 'ゴースト', '幽灵', NULL, 'Fantasma'),
  (9, 'steel', '/images/types/steel.png', 'はがね', NULL, '강철', '鋼', 'Acier', 'Stahl', 'Acero', 'Acciaio', 'Steel', NULL, 'はがね', '钢', NULL, 'Acero'),
  (10, 'fire', '/images/types/fire.png', 'ほのお', NULL, '불꽃', '火', 'Feu', 'Feuer', 'Fuego', 'Fuoco', 'Fire', NULL, 'ほのお', '火', NULL, 'Fuego'),
  (11, 'water', '/images/types/water.png', 'みず', NULL, '물', '水', 'Eau', 'Wasser', 'Agua', 'Acqua', 'Water', NULL, 'みず', '水', NULL, 'Agua'),
  (12, 'grass', '/images/types/grass.png', 'くさ', NULL, '풀', '草', 'Plante', 'Pflanze', 'Planta', 'Erba', 'Grass', NULL, 'くさ', '草', NULL, 'Planta'),
  (13, 'electric', '/images/types/electric.png', 'でんき', NULL, '전기', '電', 'Électrik', 'Elektro', 'Eléctrico', 'Elettro', 'Electric', NULL, 'でんき', '电', NULL, 'Eléctrico'),
  (14, 'psychic', '/images/types/psychic.png', 'エスパー', NULL, '에스퍼', '超能力', 'Psy', 'Psycho', 'Psíquico', 'Psico', 'Psychic', NULL, 'エスパー', '超能力', NULL, 'Psíquico'),
  (15, 'ice', '/images/types/ice.png', 'こおり', NULL, '얼음', '冰', 'Glace', 'Eis', 'Hielo', 'Ghiaccio', 'Ice', NULL, 'こおり', '冰', NULL, 'Hielo'),
  (16, 'dragon', '/images/types/dragon.png', 'ドラゴン', NULL, '드래곤', '龍', 'Dragon', 'Drache', 'Dragón', 'Drago', 'Dragon', NULL, 'ドラゴン', '龙', NULL, 'Dragón'),
  (17, 'dark', '/images/types/dark.png', 'あく', NULL, '악', '惡', 'Ténèbres', 'Unlicht', 'Siniestro', 'Buio', 'Dark', NULL, 'あく', '恶', NULL, 'Siniestro'),
  (18, 'fairy', '/images/types/fairy.png', 'フェアリー', NULL, '페어리', '妖精', 'Fée', 'Fee', 'Hada', 'Folletto', 'Fairy', NULL, 'フェアリー', '妖精', NULL, 'Hada'),
  (19, 'stellar', '/images/types/stellar.png', 'ステラ', ' Stella', ' 스텔라', '星晶', 'Stellaire', 'Stellar', 'Astral', 'Astrale', 'Stellar', NULL, 'ステラ', '星晶', NULL, 'Astral'),
  (10001, 'unknown', '/images/types/unknown.png', '？？？', NULL, '???', '???', '???', '???', '???', '???', '???', NULL, '？？？', '???', NULL, '???'),
  (10002, 'shadow', '/images/types/shadow.png', 'ダーク', NULL, '다크', '暗', 'Obscur', 'Crypto', 'Oscuro', 'Ombra', 'Shadow', NULL, 'ダーク', '暗', NULL, 'Oscuro')
ON CONFLICT(id) DO NOTHING;

CREATE UNIQUE INDEX IF NOT EXISTS idx_pokedex_types_slug ON pokedex_types(slug);

COMMIT;
