import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { ui, type UiKey } from './ui';

export type { UiKey };

/**
 * The app speaks Uzbek (Latin script) and English. Uzbek is the default,
 * because the app is built for learners in Uzbekistan.
 *
 * Lesson text is either a plain string (the same in every language, such as
 * `2x + 1 = 9`) or an object with one string per language.
 */
export type Lang = 'uz' | 'en';
export const LANGS: Lang[] = ['uz', 'en'];
export type T = string | Record<Lang, string>;

const STORAGE_KEY = 'lang';

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'uz' || saved === 'en') return saved;
  } catch {
    /* ignore */
  }
  return 'uz';
}

interface LangState {
  lang: Lang;
  setLang: (l: Lang) => void;
}

const LangContext = createContext<LangState>({ lang: 'uz', setLang: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

/** Pick the string for a language. */
export function tr(text: T, lang: Lang): string {
  return typeof text === 'string' ? text : text[lang];
}

function fill(s: string, vars?: Record<string, string | number>) {
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

/** A UI string in both languages, for code that runs outside React (such as a widget's `check`). */
export function ut(key: UiKey, vars?: Record<string, string | number>): Record<Lang, string> {
  return { uz: fill(ui[key].uz, vars), en: fill(ui[key].en, vars) };
}

/** Returns a translator for lesson text (`T`) and UI strings (keys of `ui`). */
export function useT() {
  const { lang } = useLang();
  const t = (text: T) => tr(text, lang);
  const u = (key: UiKey, vars?: Record<string, string | number>) => fill(ui[key][lang], vars);
  return { lang, t, u };
}

/** A small "UZ | EN" segmented switch. */
export function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="lang-switch" role="radiogroup" aria-label="Til / Language">
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          role="radio"
          aria-checked={lang === l}
          className={lang === l ? 'is-on' : ''}
          onClick={() => setLang(l)}
        >
          {l === 'uz' ? 'O‘zbekcha' : 'English'}
        </button>
      ))}
    </div>
  );
}
