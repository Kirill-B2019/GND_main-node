"use client";

import { create } from "zustand";
import type { Lang } from "./translations";

const COOKIE_NAME = "ganimed-lang";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 год

function readCookie(): Lang | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${COOKIE_NAME}=`));
  if (!match) return null;
  const value = match.split("=")[1];
  return value === "en" ? "en" : value === "ru" ? "ru" : null;
}

function writeCookie(lang: Lang) {
  if (typeof document === "undefined") return;
  document.cookie = `${COOKIE_NAME}=${lang}; path=/; max-age=${COOKIE_MAX_AGE}; samesite=lax`;
}

interface LangState {
  lang: Lang;
  initialized: boolean;
  setLang: (lang: Lang) => void;
  toggle: () => void;
  init: () => void;
}

export const useLangStore = create<LangState>((set, get) => ({
  lang: "ru", // по умолчанию — русский
  initialized: false,
  setLang: (lang) => {
    writeCookie(lang);
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang === "ru" ? "ru" : "en";
    }
    set({ lang });
  },
  toggle: () => {
    const next: Lang = get().lang === "ru" ? "en" : "ru";
    get().setLang(next);
  },
  init: () => {
    if (get().initialized) return;
    const cookie = readCookie();
    const lang: Lang = cookie ?? "ru";
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang === "ru" ? "ru" : "en";
    }
    set({ lang, initialized: true });
  },
}));

/** Инициализация языка из cookie при монтировании (гидратация безопасна: дефолт ru). */
export function useLangInit() {
  const init = useLangStore((s) => s.init);
  // вызывается один раз на верхнем уровне page.tsx
  return init;
}
