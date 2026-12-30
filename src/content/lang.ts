export type Locale = "en" | "my";

/** A string that exists in both site languages. */
export type L = Record<Locale, string>;

/** A list of lines, one per language. */
export type LList = Record<Locale, string[]>;
