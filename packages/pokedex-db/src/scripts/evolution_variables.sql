-- PokeAPI/pokeapi@b5b860c21d16c158c53cf5a26bc576fac17ea1e9: evolution_variables.csv, evolution_variable_prose.csv
BEGIN TRANSACTION;

CREATE TABLE IF NOT EXISTS pokedex_evolution_variables (
  id INTEGER PRIMARY KEY,
  slug TEXT NOT NULL,
  symbol TEXT NOT NULL,
  data_type TEXT NOT NULL,
  version_group_id INTEGER NOT NULL,
  source TEXT NOT NULL,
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
  name_es_mx TEXT,
  description_ja_jp_hrkt TEXT,
  description_ja_jp_roma TEXT,
  description_ko_kr TEXT,
  description_zh_tw_hant TEXT,
  description_fr_fr TEXT,
  description_de_de TEXT,
  description_es_es TEXT,
  description_it_it TEXT,
  description_en_us TEXT,
  description_cs_cz TEXT,
  description_ja_jp TEXT,
  description_zh_cn_hans TEXT,
  description_pt_br TEXT,
  description_es_mx TEXT
);

-- Preserve existing rows when initialization is repeated.
INSERT INTO pokedex_evolution_variables (
  id,
  slug,
  symbol,
  data_type,
  version_group_id,
  source,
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
  name_es_mx,
  description_ja_jp_hrkt,
  description_ja_jp_roma,
  description_ko_kr,
  description_zh_tw_hant,
  description_fr_fr,
  description_de_de,
  description_es_es,
  description_it_it,
  description_en_us,
  description_cs_cz,
  description_ja_jp,
  description_zh_cn_hans,
  description_pt_br,
  description_es_mx
) VALUES
  (1, 'encryption-constant', 'EC', 'uint32', 15, 'pokemon', NULL, NULL, NULL, NULL, 'Constante de Chiffrement', NULL, NULL, NULL, 'Encryption Constant', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Un entier non signé de 32 bits introduit en 6e génération, généré en même temps que la valeur de personnalité. Il est utilisé pour déterminer les variations de forme et d''évolution (comme Insolourdo, Compagnol et Chenipotte), les motifs de Spinda, le départage des caractéristiques et la structuration des données du Pokémon.', NULL, NULL, NULL, 'An unsigned 32-bit integer introduced in Generation VI that is generated alongside a Pokémon''s personality value. It is used to calculate internal form variations (such as Dudunsparce, Maushold, and Wurmple), determine Spinda spot patterns, break ties in characteristic calculations, and structure Pokémon data.', NULL, NULL, NULL, NULL, NULL),
  (2, 'personality-value', 'PID', 'uint32', 5, 'pokemon', NULL, NULL, NULL, NULL, 'Valeur de Personnalité', NULL, NULL, NULL, 'Personality Value', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Un entier non signé de 32 bits généré lors de la création d''un Pokémon. Introduite en 3e génération, cette valeur détermine plusieurs attributs intrinsèques, tels que la Nature (en 3G et 4G), le sexe, le talent, le caractère chromatique (Shiny), les motifs de Spinda ou encore la branche d''évolution de certains Pokémon (comme Chenipotte).', NULL, NULL, NULL, 'An unsigned 32-bit integer generated when a Pokémon is first created by the game. Introduced in Generation III, it dictates various internal characteristics of a Pokémon, including its Nature (in Gens III–IV), gender, ability, shininess, Unown letter, Spinda spots, and evolution branch (such as Wurmple).', NULL, NULL, NULL, NULL, NULL),
  (3, 'spin-direction', 'SPIN_DIR', 'uint8', 20, 'player-input', NULL, NULL, NULL, NULL, 'Sens de Rotation', NULL, NULL, NULL, 'Spin Direction', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Le sens dans lequel Crèmy est tourné pour le faire évoluer, introduit dans Pokémon Épée et Bouclier : 0 pour le sens horaire, 1 pour le sens antihoraire. Avec la durée de rotation et le moment de la journée, il détermine la Crème que reçoit le Charmilly obtenu.', NULL, NULL, NULL, 'The direction in which Milcery is spun to evolve it, introduced in Pokémon Sword and Shield: 0 for clockwise, 1 for counter-clockwise. Together with the spin duration and the time of day, it determines which Cream the resulting Alcremie receives.', NULL, NULL, NULL, NULL, NULL),
  (4, 'spin-duration', 'SPIN_SEC', 'uint8', 20, 'player-input', NULL, NULL, NULL, NULL, 'Durée de Rotation', NULL, NULL, NULL, 'Spin Duration', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'La durée en secondes de la rotation effectuée pour faire évoluer Crèmy, introduite dans Pokémon Épée et Bouclier. Avec le sens de rotation et le moment de la journée, elle détermine la Crème que reçoit le Charmilly obtenu.', NULL, NULL, NULL, 'The length in seconds of the spin performed to evolve Milcery, introduced in Pokémon Sword and Shield. Together with the spin direction and the time of day, it determines which Cream the resulting Alcremie receives.', NULL, NULL, NULL, NULL, NULL)
ON CONFLICT(id) DO NOTHING;

CREATE UNIQUE INDEX IF NOT EXISTS idx_pokedex_evolution_variables_slug ON pokedex_evolution_variables(slug);
CREATE INDEX IF NOT EXISTS idx_pokedex_evolution_variables_version_group_id ON pokedex_evolution_variables(version_group_id);

COMMIT;
