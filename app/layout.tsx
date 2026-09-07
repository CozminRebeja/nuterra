import type { Metadata } from "next"
import { Bricolage_Grotesque, Inter, Inter_Tight } from "next/font/google"

import "./globals.css"
import { LangProvider } from "@/components/lang"
import { CONTENT } from "@/lib/site"

const inter = Inter({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-inter",
})

/* Bricolage has no cyrillic; Inter Tight stays loaded to catch those glyphs. */
const bricolage = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
  variable: "--font-bricolage",
})

const interTight = Inter_Tight({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["500", "600"],
  variable: "--font-inter-tight",
})

export const metadata: Metadata = {
  title: CONTENT.ro.metaTitle,
  description: CONTENT.ro.metaDescription,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="ro"
      className={`${inter.variable} ${bricolage.variable} ${interTight.variable}`}
    >
      <body className="antialiased">
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  )
}
