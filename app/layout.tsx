import type { Metadata } from "next"
import { Bodoni_Moda, Inter, Inter_Tight } from "next/font/google"

import "./globals.css"
import { LangProvider } from "@/components/lang"

const inter = Inter({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-inter",
})

const interTight = Inter_Tight({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["500"],
  variable: "--font-inter-tight",
})

const bodoni = Bodoni_Moda({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600"],
  variable: "--font-bodoni",
})

export const metadata: Metadata = {
  title: "Nuterra Group — Peste 200 de hectare de teren fertil",
  description:
    "Nuterra Group lucrează 200 de acri în Moldova. Cultivăm nuci și piersici plate — două culturi care cer lucruri complet diferite de la noi.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="ro"
      className={`${inter.variable} ${interTight.variable} ${bodoni.variable}`}
    >
      <body className="antialiased">
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  )
}
