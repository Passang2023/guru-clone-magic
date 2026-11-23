import type { Language } from "@/lib/language";
import { TRANSLATIONS } from "@/lib/translations";

export function useTranslation(lang: Language) {
  const t = (text: string) => (lang === "dz" ? (TRANSLATIONS[text] ?? text) : text);
  const dz = (className: string) => (lang === "dz" ? `dz-text ${className}` : className);

  return { t, dz };
}
