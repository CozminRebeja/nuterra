"use client"

import * as React from "react"
import { Globe } from "lucide-react"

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
 * Language switch. The file draws it as a bare globe pill, so the control is a
 * native <select> laid transparently over that pill: the design stays, and the
 * platform supplies the keyboard handling, labelling and mobile picker.
 */
export function LangSwitch() {
  const { lang, setLang, t } = useLang()

  return (
    <span className="relative grid size-8 place-items-center rounded-full bg-black/32 text-white backdrop-blur-sm">
      <Globe className="size-4" aria-hidden />
      <select
        aria-label={t.langName}
        value={lang}
        onChange={(e) => setLang(e.target.value as Lang)}
        className="absolute inset-0 cursor-pointer appearance-none bg-transparent text-transparent opacity-0"
      >
        {LANGS.map((l) => (
          <option key={l} value={l}>
            {LANG_LABEL[l]}
          </option>
        ))}
      </select>
    </span>
  )
}
