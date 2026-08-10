"use client"

import * as React from "react"

import { CONTENT, LANG_LABEL, LANGS, type Lang } from "@/lib/site"

const LangContext = React.createContext<{
  lang: Lang
  setLang: (lang: Lang) => void
}>({ lang: "ro", setLang: () => {} })

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = React.useState<Lang>("ro")

  React.useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const value = React.useMemo(() => ({ lang, setLang }), [lang])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

/** The dictionary for the active language, plus the setter. */
export function useLang() {
  const { lang, setLang } = React.useContext(LangContext)
  return { lang, setLang, t: CONTENT[lang] }
}

/**
 * Footer language switch. Sized and tracked like the footer's other 16px copy,
 * so it reads as part of the contact block rather than as bolted-on chrome.
 */
export function LangSwitch() {
  const { lang, setLang, t } = useLang()

  return (
    <div
      className="flex items-center gap-5"
      role="group"
      aria-label={t.langName}
    >
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`text-base leading-7 font-medium tracking-[-0.025em] transition-colors ${
            lang === l
              ? "text-white underline [text-underline-position:from-font]"
              : "text-white/50 hover:text-white"
          }`}
        >
          {LANG_LABEL[l]}
        </button>
      ))}
    </div>
  )
}
