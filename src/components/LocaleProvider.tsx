"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { dictionaries } from "../data/index.ts";
import type {
  Locale,
  PortfolioContent,
  TextDirection,
} from "../data/types.ts";
import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  getBrowserStorage,
  getLocaleDirection,
  readStoredLocale,
  resolveLocale,
  writeStoredLocale,
} from "../lib/locale.ts";

export interface LocaleContextValue {
  readonly locale: Locale;
  readonly direction: TextDirection;
  readonly content: PortfolioContent;
  readonly setLocale: (nextLocale: Locale) => void;
  readonly toggleLocale: () => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

type LocaleListener = () => void;

const listeners = new Set<LocaleListener>();
let inMemoryLocale: Locale | null = null;

function emitLocaleChange(): void {
  for (const listener of listeners) {
    listener();
  }
}

function subscribeLocale(listener: LocaleListener): () => void {
  listeners.add(listener);

  const handleStorage = (event: StorageEvent): void => {
    if (event.key === LOCALE_STORAGE_KEY || event.key === null) {
      inMemoryLocale =
        event.newValue === null
          ? DEFAULT_LOCALE
          : resolveLocale(event.newValue);
      emitLocaleChange();
    }
  };

  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }

  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

function getClientLocaleSnapshot(): Locale {
  if (inMemoryLocale !== null) {
    return inMemoryLocale;
  }
  const stored = readStoredLocale(getBrowserStorage());
  inMemoryLocale = stored;
  return stored;
}

function getServerLocaleSnapshot(): Locale {
  return DEFAULT_LOCALE;
}

export function LocaleProvider({ children }: { readonly children: ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getClientLocaleSnapshot,
    getServerLocaleSnapshot,
  );

  const direction = getLocaleDirection(locale);
  const content = dictionaries[locale];

  const setLocale = useCallback((nextLocale: Locale) => {
    const resolved = resolveLocale(nextLocale);
    inMemoryLocale = resolved;
    writeStoredLocale(resolved, getBrowserStorage());
    emitLocaleChange();
  }, []);

  const toggleLocale = useCallback(() => {
    const current = getClientLocaleSnapshot();
    const next: Locale = current === "en" ? "fa" : "en";
    inMemoryLocale = next;
    writeStoredLocale(next, getBrowserStorage());
    emitLocaleChange();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (root.lang !== locale) {
      root.lang = locale;
    }
    if (root.dir !== direction) {
      root.dir = direction;
    }
    if (document.title !== content.meta.title) {
      document.title = content.meta.title;
    }
    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (
      descriptionMeta &&
      descriptionMeta.getAttribute("content") !== content.meta.description
    ) {
      descriptionMeta.setAttribute("content", content.meta.description);
    }
  }, [locale, direction, content.meta.title, content.meta.description]);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      direction,
      content,
      setLocale,
      toggleLocale,
    }),
    [locale, direction, content, setLocale, toggleLocale],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (context === null) {
    throw new Error("useLocale must be used within a LocaleProvider.");
  }
  return context;
}
