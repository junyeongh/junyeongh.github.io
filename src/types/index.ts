export type Language = 'en' | 'ko';

/** Text in every language of the site. */
export type Localized<T = string> = Record<Language, T>;
