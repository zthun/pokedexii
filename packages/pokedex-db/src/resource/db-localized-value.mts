export type ZPokedexDbLocale =
  | "ko_kr"
  | "fr_fr"
  | "de_de"
  | "es_es"
  | "it_it"
  | "en_us"
  | "cs_cz"
  | "ja_jp"
  | "pt_br"
  | "es_mx"
  | "ja_jp_hrkt"
  | "ja_jp_roma"
  | "zh_tw_hant"
  | "zh_cn_hans";

type R<T extends string> = Record<`${T}_${ZPokedexDbLocale}`, string>;
export type ZPokedexDbLocalizedValue<T extends string> = Partial<R<T>>;
