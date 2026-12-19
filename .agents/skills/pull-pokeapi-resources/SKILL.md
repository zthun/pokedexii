---
name: pull-pokeapi-resources
description: >
  Pull database content from the pokeapi
---

# Pull PokeAPI Resources

Populate pokedex-db with static data from the PokeAPI CSV dataset.

Generate SQL scripts that create missing tables and populate them with the
imported data. Follow the project's existing SQL conventions, script
organization, and execution order. Do not execute generated scripts or modify a
live database unless explicitly requested.

## Source of Truth

1. Inspect the existing resource interfaces and related models in
   [pokedex](../../../packages/pokedex/src) before generating a schema.
2. Use [IZResource](../../../packages/pokedex/src/resource/resource.mts) as the
   common resource contract. Inspect specialized interfaces to determine
   additional columns and relationships.
3. Use the PokeAPI CSV files as the source of seed values. Inspect CSV headers
   and key columns rather than assuming every file has the same structure.
4. Do not create fields or relationships that cannot be justified by the models
   or source data. Report ambiguous or unsupported mappings rather than
   inventing values.

## Database Initialization

The pokedex-db package uses an ephemeral, in-memory SQLite database. The
database is initialized when the application starts and discarded when the
application stops.

SQL scripts represent the complete database schema and its static content. They
are initialization scripts, not migrations.

When generating or updating SQL scripts:

- Modify existing initialization scripts directly.
- Do not generate incremental migration scripts.
- Generate the complete dataset rather than incremental changes.
- Remove obsolete columns and records from the initialization scripts.
- Create tables and insert records in dependency order.
- Preserve primary keys, foreign keys, and other relational constraints.
- Wrap data insertion in transactions to minimize initialization time.
- Validate the scripts against an empty in-memory SQLite database.

The generated scripts must produce a complete, consistent, and deterministic
database without requiring any previous database state.

## Resource Mapping

For each requested resource type:

1. Identify the primary source CSV and its related _names.csv.
2. Match the source resource ID and related foreign keys explicitly. Related CSV
   files may use different key names; do not infer a join solely from their
   filenames.
3. Create one table per resource type, with localized fields flattened into that
   table. Do not create separate localization tables or JSON columns. You can
   tell you need localized string when the type is
   [IZLocalizedString](../../../packages/pokedex/src/resource/localized-string.mts)
4. Map source fields to the existing Pokedexii models. Preserve supported
   resource relationships and column types.
5. Generate table creation statements and idempotent data-loading statements.
   Re-running the scripts should not create duplicates or unexpectedly overwrite
   unrelated data.

Common [IZResource](../../../packages/pokedex/src/resource/resource.mts) mappings:

| PokeAPI CSV column | Pokedexii field |
| ------------------ | --------------- |
| id                 | id              |
| identifier         | slug            |

Additional columns must be derived from the specific resource model and CSV
file.

## Indexes and Constraints

All resource tables must adhere to the following requirements:

- Define id as an INTEGER PRIMARY KEY.
- Define slug as TEXT NOT NULL.
- Create a unique index on slug.
- Do not create redundant indexes on primary keys.
- Index foreign key columns used for resource lookups and joins.
- Create additional indexes based on known application query patterns.
- Create secondary indexes after inserting static data to optimize database
  initialization.

Name indexes using the idx_<table>_<column> convention.

## Localized Strings

Look for matching <resource>_names.csv files. Map localized strings into the
resource's main table using underscore-separated column names.

- Names use name_<locale>.
- Preserve Unicode characters and original text. Treat missing translations as
  NULL; do not invent or machine-translate values.
- Map local_language_id (or language_id, depending on the CSV) through PokeAPI's
  languages.csv.
- Check the actual CSV headers to decide which source text field corresponds to
  name or description. For example, prose files may have multiple text fields
  with different meanings.

## Language Mapping

Use the following verified PokeAPI language IDs and column suffixes:

| Language ID | Column suffix |
| ----------- | ------------- |
| 1           | ja_jp_hrkt    |
| 2           | ja_jp_roma    |
| 3           | ko_kr         |
| 4           | zh_tw_hant    |
| 5           | fr_fr         |
| 6           | de_de         |
| 7           | es_es         |
| 8           | it_it         |
| 9           | en_us         |
| 10          | cs_cz         |
| 11          | ja_jp         |
| 12          | zh_cn_hans    |
| 13          | pt_br         |
| 14          | es_mx         |

For each localized field supported by the resource model, create nullable TEXT
columns using the suffixes above. Examples: name_en_us, name_ja_jp,
description_fr_fr, description_zh_cn_hans.

Only populate a field when a corresponding CSV value exists. A language's
presence in languages.csv does not guarantee that every resource has a
translation.

## SQL Generation

- Use SQL compatible with the database engine and migration conventions already
  used by pokedex-db (SQLite when applicable).
- Use CREATE TABLE IF NOT EXISTS for tables that do not yet exist. If an
  existing table needs additional columns, handle that using the project's
  migration conventions; CREATE TABLE IF NOT EXISTS does not update an existing
  schema.
- Ensure primary keys, appropriate types, and supported relationships reflect
  the Pokedexii models.
- Escape SQL string literals correctly, including apostrophes, quotes where
  required, multiline text, and non-ASCII characters.
- Preserve stable PokeAPI resource IDs unless the destination model explicitly
  requires another key strategy.
- Prefer transactions for related data changes, and ensure repeated imports have
  a documented conflict/update strategy.
- Do not drop tables, delete existing data, or perform destructive schema
  changes unless explicitly requested.

## Validation

Before completing the task:

1. Confirm that every generated table and column maps to an existing model or an
   explicitly approved extension.
2. Verify source-to-resource joins using actual CSV column names and key values.
3. Check representative records in multiple languages, including a Unicode
   language and English.
4. Check missing translations and any duplicate resource/language combinations.
5. Verify the SQL parses and can be run repeatedly without duplicate rows, using
   a temporary database when feasible.
6. Summarize the created or updated scripts, imported resource types, any
   unresolved mappings, and any source fields intentionally excluded.
