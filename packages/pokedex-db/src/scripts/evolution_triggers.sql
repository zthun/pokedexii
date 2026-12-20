-- PokeAPI/pokeapi@b5b860c21d16c158c53cf5a26bc576fac17ea1e9: evolution_triggers.csv, evolution_trigger_prose.csv
BEGIN TRANSACTION;

CREATE TABLE IF NOT EXISTS pokedex_evolution_triggers (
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
INSERT INTO pokedex_evolution_triggers (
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
  (1, 'level-up', NULL, NULL, NULL, NULL, 'Montée de niveau', 'Levelaufstieg', NULL, NULL, 'Level up', NULL, NULL, NULL, NULL, NULL),
  (2, 'trade', NULL, NULL, NULL, NULL, 'Échange', 'Tausch oder Verbindungsschnur', NULL, NULL, 'Trade or Linking Cord', NULL, NULL, NULL, NULL, NULL),
  (3, 'use-item', NULL, NULL, NULL, NULL, 'Utilisation d’un objet', 'Gegenstand nutzen', NULL, NULL, 'Use item', NULL, NULL, NULL, NULL, NULL),
  (4, 'shed', NULL, NULL, NULL, NULL, 'Place dans l’équipe et une Poké Ball', 'Platz im Team und ein Pokéball', NULL, NULL, 'Shed', NULL, NULL, NULL, NULL, NULL),
  (5, 'spin', NULL, NULL, NULL, NULL, 'Tourner sur soi-même', NULL, NULL, NULL, 'Spin', NULL, NULL, NULL, NULL, NULL),
  (6, 'tower-of-darkness', NULL, NULL, NULL, NULL, 'Interagir avec le Rouleau des Ténèbres dans la Tour des Ténèbres', NULL, NULL, NULL, 'Train in the Tower of Darkness', NULL, NULL, NULL, NULL, NULL),
  (7, 'tower-of-waters', NULL, NULL, NULL, NULL, 'Interagir avec le Rouleau de l’Eau dans la Tour de l’Eau', NULL, NULL, NULL, 'Train in the Tower of Waters', NULL, NULL, NULL, NULL, NULL),
  (8, 'three-critical-hits', NULL, NULL, NULL, NULL, 'Faire 3 coups critiques en un combat', NULL, NULL, NULL, 'Land three critical hits in a battle', NULL, NULL, NULL, NULL, NULL),
  (9, 'take-damage', NULL, NULL, NULL, NULL, 'Aller quelque part après avoir encaissé des dommages', NULL, NULL, NULL, 'Go somewhere after taking damage', NULL, NULL, NULL, NULL, NULL),
  (10, 'in-battle-level-up', NULL, NULL, NULL, NULL, 'Montée de niveau en combat', NULL, NULL, NULL, 'Level up in battle', NULL, NULL, NULL, NULL, NULL),
  (11, 'agile-style-move', NULL, NULL, NULL, NULL, 'Utiliser une capacité sous style agile', NULL, NULL, NULL, 'Use move in agile style', NULL, NULL, NULL, NULL, NULL),
  (12, 'strong-style-move', NULL, NULL, NULL, NULL, 'Utiliser une capacité sous style puissant', NULL, NULL, NULL, 'Use move in strong style', NULL, NULL, NULL, NULL, NULL),
  (13, 'recoil-damage', NULL, NULL, NULL, NULL, 'Subir des dégâts de contrecoup', NULL, NULL, NULL, 'Take recoil damage', NULL, NULL, NULL, NULL, NULL),
  (14, 'use-move', NULL, NULL, NULL, NULL, 'Utiliser une capacité', NULL, NULL, NULL, 'Use move', NULL, NULL, NULL, NULL, NULL),
  (15, 'three-defeated-bisharp', NULL, NULL, NULL, NULL, 'Vaincre trois Scalproie en tenant un Emblème du Général', NULL, NULL, NULL, 'Defeat three Bisharp that hold a Leader''s Crest', NULL, NULL, NULL, NULL, NULL),
  (16, 'gimmighoul-coins', NULL, NULL, NULL, NULL, 'Collectionner 999 Pièces Mordudor', NULL, NULL, NULL, 'Collect 999 Gimmighoul Coins', NULL, NULL, NULL, NULL, NULL),
  (17, 'meltan-candies', NULL, NULL, NULL, NULL, 'Donner 400 Bonbons Meltan dans Pokémon GO', NULL, NULL, NULL, 'Feed 400 Meltan Candies in Pokémon GO', NULL, NULL, NULL, NULL, NULL),
  (18, 'unclassified', NULL, NULL, NULL, NULL, 'Non classé', NULL, NULL, NULL, 'Unclassified', NULL, NULL, NULL, NULL, NULL)
ON CONFLICT(id) DO NOTHING;

CREATE UNIQUE INDEX IF NOT EXISTS idx_pokedex_evolution_triggers_slug ON pokedex_evolution_triggers(slug);

COMMIT;
