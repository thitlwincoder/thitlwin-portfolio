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
import type { L, LList, Locale } from "@/content/lang";

type LangContextValue = {
  lang: Locale;
  setLang: (lang: Locale) => void;
  /** Pick the active language from a bilingual string. */
  t: (value: L) => string;
  /** Pick the active language from a pair of line lists. */
  tl: (value: LList) => string[];
};

const STORAGE_KEY = "tl-lang";
const listeners = new Set<() => void>();

function readStored(): Locale {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "my" ? "my" : "en";
  } catch {
    return "en";
  }
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  // English on the server; the stored choice takes over right after hydration.
  const lang = useSyncExternalStore(subscribe, readStored, () => "en" as const);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Locale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be blocked; the switch still works for this page view.
    }
    document.documentElement.lang = next;
    listeners.forEach((listener) => listener());
  }, []);

  const t = useCallback((value: L) => value[lang], [lang]);
  const tl = useCallback((value: LList) => value[lang], [lang]);

  const value = useMemo(() => ({ lang, setLang, t, tl }), [lang, setLang, t, tl]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}
