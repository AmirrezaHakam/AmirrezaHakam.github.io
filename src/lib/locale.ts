import type { Locale, TextDirection } from "../data/types.ts";

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_STORAGE_KEY = "amirreza-portfolio-locale";

export interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function isLocale(value: unknown): value is Locale {
  return value === "en" || value === "fa";
}

export function resolveLocale(value: unknown): Locale {
  if (typeof value !== "string") {
    return DEFAULT_LOCALE;
  }
  const normalized = value.trim().toLowerCase();
  return isLocale(normalized) ? normalized : DEFAULT_LOCALE;
}

export function getLocaleDirection(locale: Locale): TextDirection {
  return locale === "fa" ? "rtl" : "ltr";
}

export function getBrowserStorage(): KeyValueStorage | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    return window.localStorage;
  } catch (error: unknown) {
    if (process.env.NODE_ENV === "development") {
      console.warn("[locale] Browser localStorage getter is restricted:", error);
    }
    return null;
  }
}

export function readStoredLocale(
  storage: KeyValueStorage | null | undefined,
): Locale {
  if (!storage) {
    return DEFAULT_LOCALE;
  }
  try {
    const raw = storage.getItem(LOCALE_STORAGE_KEY);
    return resolveLocale(raw);
  } catch (error: unknown) {
    if (process.env.NODE_ENV === "development") {
      console.warn(
        "[locale] Falling back to default locale; storage read failed:",
        error,
      );
    }
    return DEFAULT_LOCALE;
  }
}

export function writeStoredLocale(
  locale: Locale,
  storage: KeyValueStorage | null | undefined,
): boolean {
  const validLocale = resolveLocale(locale);
  if (!storage) {
    return false;
  }
  try {
    storage.setItem(LOCALE_STORAGE_KEY, validLocale);
    return true;
  } catch (error: unknown) {
    if (process.env.NODE_ENV === "development") {
      console.warn("[locale] Could not persist locale to storage:", error);
    }
    return false;
  }
}
