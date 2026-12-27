import { en } from "./en.ts";
import { fa } from "./fa.ts";
import type { Locale, PortfolioContent } from "./types.ts";

export const dictionaries: Readonly<Record<Locale, PortfolioContent>> = {
  en,
  fa,
};

export { en, fa };
export type * from "./types.ts";
