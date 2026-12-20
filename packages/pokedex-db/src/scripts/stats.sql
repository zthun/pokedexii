-- PokeAPI/pokeapi@b5b860c21d16c158c53cf5a26bc576fac17ea1e9: stats.csv, stat_names.csv
BEGIN TRANSACTION;

CREATE TABLE IF NOT EXISTS pokedex_stats (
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
INSERT INTO pokedex_stats (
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
  (1, 'hp', 'HP', NULL, 'HP', 'HP', 'PV', 'KP', 'PS', 'PS', 'HP', NULL, NULL, 'HP', NULL, 'PS'),
  (2, 'attack', 'こうげき', NULL, '공격', '攻擊', 'Attaque', 'Angriff', 'Ataque', 'Attacco', 'Attack', NULL, NULL, '攻击', NULL, 'Ataque'),
  (3, 'defense', 'ぼうぎょ', NULL, '방어', '防禦', 'Défense', 'Verteidigung', 'Defensa', 'Difesa', 'Defense', NULL, NULL, '防御', NULL, 'Defensa'),
  (4, 'special-attack', 'とくこう', NULL, '특수공격', '特攻', 'Attaque Spéciale', 'Spezialangriff', 'Ataque Especial', 'Attacco Speciale', 'Special Attack', NULL, NULL, '特攻', NULL, 'Ataque Especial'),
  (5, 'special-defense', 'とくぼう', NULL, '특수방어', '特防', 'Défense Spéciale', 'Spezialverteidigung', 'Defensa Especial', 'Difesa Speciale', 'Special Defense', NULL, NULL, '特防', NULL, 'Defensa Especial'),
  (6, 'speed', 'すばやさ', NULL, '스피드', '速度', 'Vitesse', 'Initiative', 'Velocidad', 'Velocità', 'Speed', NULL, NULL, '速度', NULL, 'Velocidad'),
  (7, 'accuracy', 'めいちゅう', NULL, '명중률', '命中', 'Précision', 'Genauigkeit', 'Precisión', 'precisione', 'accuracy', NULL, NULL, '命中', NULL, 'Precisión'),
  (8, 'evasion', 'かいひ', NULL, '회피율', '閃避', 'Esquive', 'Fluchtwert', 'Evasión', 'elusione', 'evasion', NULL, NULL, '闪避', NULL, 'Evasión'),
  (9, 'special', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL)
ON CONFLICT(id) DO NOTHING;

CREATE UNIQUE INDEX IF NOT EXISTS idx_pokedex_stats_slug ON pokedex_stats(slug);

COMMIT;
