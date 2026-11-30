"use client";

import { useLangStore } from "@/lib/lang-store";
import { getTranslations } from "@/lib/translations";

/** Хук доступа к переводам текущего языка. */
export function useT() {
  const lang = useLangStore((s) => s.lang);
  return getTranslations(lang);
}

export function useLang() {
  return useLangStore((s) => s.lang);
}
