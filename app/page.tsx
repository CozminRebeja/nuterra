"use client"

import Image from "next/image"

import { LangSwitch, useLang } from "@/components/lang"
import { Motion } from "@/components/motion"
import { Wordmark } from "@/components/wordmark"
import { EMAIL } from "@/lib/site"

const HEADING =
  "font-display text-[clamp(2rem,5vw,4rem)] leading-[1.2] tracking-[-0.01em]"

const FOOT_TEXT =
  "text-base leading-7 font-medium tracking-[-0.025em] text-white"

/**
 * Content column. Backgrounds and photography stay full-bleed; everything a
 * visitor reads sits inside this. At the Figma's 1440 the gutter still decides
 * the width (1248px), so the cap only starts binding past ~1472.
 */
const SHELL = "mx-auto w-full max-w-7xl"

/** Contact call-to-action, on dark ground in both places it appears. */
const CTA =
  "inline-flex items-center rounded-full bg-white px-6 py-3 text-base font-medium tracking-[-0.025em] text-ink transition-colors hover:bg-paper"

export default function Page() {
  const { lang, t } = useLang()

  return (
    <>
      {/* Remounting on language change lets ScrollTrigger re-measure the new copy. */}
      <Motion key={lang} />

      <header className="absolute inset-x-0 top-0 z-10 gutter py-4">
        <div className={`${SHELL} flex items-center justify-between gap-4`}>
          <a href="#top" aria-label="Nuterra Group">
            <Wordmark mark />
          </a>
          <a href="#contact" className={CTA}>
            {t.contact}
          </a>
        </div>
      </header>

      <main id="top">
        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="relative flex h-[100dvh] min-h-[34rem] overflow-hidden gutter pb-16 md:pb-20 xl:pb-24">
          <div aria-hidden className="absolute inset-0 overflow-hidden">
            {/* The poster carries the first paint and every no-video case. */}
            <video
              src="/video/hero.mp4"
              poster="/img/hero-poster.webp"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
              data-anim="hero-media"
            />
            <div className="absolute inset-0 bg-veil" />
          </div>

          <div
            className={`${SHELL} relative flex flex-col items-start justify-end gap-4`}
          >
            <p
              className="text-[clamp(1rem,2vw,1.5rem)] leading-[1.2] font-medium text-white"
              data-anim="hero-eyebrow"
            >
              {t.hero.eyebrow}
            </p>
            <h1
              className="font-display text-[clamp(2.75rem,8vw,6rem)] leading-none tracking-[-0.01em] text-white"
              data-anim="hero-title"
            >
              {t.hero.title[0]}
              <br />
              {t.hero.title[1]}
            </h1>
            <a href="#contact" className={`${CTA} mt-2`} data-anim="hero-cta">
              {t.contact}
            </a>
          </div>
        </section>

        {/* ── The statement. Words are pulled to full white by the scroll. ── */}
        <section className="relative overflow-hidden bg-moss gutter section-y">
          {/* Oversized mark bleeding off the right edge, as in the Figma. */}
          {/* Plain <img>: next/image refuses SVG without dangerouslyAllowSVG. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/watermark.svg"
            alt=""
            aria-hidden
            className="pointer-events-none absolute top-0 left-1/2 h-full w-auto"
          />
          <div className={`${SHELL} relative`}>
            <p
              className="max-w-[64rem] font-display text-[clamp(1.75rem,4.4vw,4rem)] leading-[1.2] tracking-[-0.01em] text-white"
              data-anim="statement"
            >
              {t.statement.split(" ").map((w, i) => (
                <span key={`${w}-${i}`} className="word">
                  {w}{" "}
                </span>
              ))}
            </p>
          </div>
        </section>

        {/* ── Produse ──────────────────────────────────────────── */}
        <section className="gutter section-y">
          <div className={`${SHELL} flex flex-col gap-12`}>
            <h2 className={`max-w-[64rem] ${HEADING}`} data-anim="heading">
              {t.productsHeading}
            </h2>

            <div className="grid gap-4 md:grid-cols-[437fr_389fr_389fr] md:items-start">
              {t.products.map((p, i) => (
                <div
                  key={p.image}
                  className={i === 1 ? "md:pt-16" : i === 2 ? "md:pt-32" : ""}
                >
                  <article
                    className="relative flex h-[26rem] flex-col justify-between overflow-hidden rounded-2xl bg-card p-6 sm:h-[32rem] lg:h-[600px]"
                    data-anim="card"
                  >
                    <div aria-hidden className="absolute inset-0">
                      <Image
                        src={p.image}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(to_top,#1f1915_0%,rgb(31_25_21/0.32)_40%)]" />
                    </div>

                    <div aria-hidden className="relative size-16 bg-veil" />

                    <div className="relative flex flex-col gap-4 tracking-[-0.4px] text-white">
                      <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.2]">
                        {p.name}
                      </h3>
                      <p className="text-[clamp(1rem,1.6vw,1.25rem)] leading-[1.4]">
                        {p.body}
                      </p>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Despre Noi ───────────────────────────────────────── */}
        <section className="gutter section-y">
          <div className={`${SHELL} flex flex-col gap-12`}>
            <h2 className={`max-w-[64rem] ${HEADING}`} data-anim="heading">
              {t.aboutHeading}
            </h2>

            <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
              <div className="relative h-[18rem] w-full overflow-hidden rounded-3xl sm:h-[24rem] lg:h-[600px] lg:w-[891px] lg:shrink lg:grow-0 lg:basis-[891px]">
                <Image
                  src="/img/despre-noi.webp"
                  alt={t.aboutAlt}
                  fill
                  sizes="(min-width: 1024px) 891px, 100vw"
                  className="object-cover"
                  data-anim="about-img"
                />
              </div>

              <div
                className="py-6 lg:max-w-[456px] lg:flex-1"
                data-anim="about-text"
              >
                {t.about.map((p, i) => (
                  <p
                    key={p}
                    className={`text-base leading-7 font-medium tracking-[-0.025em] ${
                      i < t.about.length - 1 ? "mb-5" : ""
                    }`}
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── Contact ────────────────────────────────────────────── */}
      <footer id="contact" className="relative flex h-[100dvh] min-h-[34rem] overflow-hidden gutter pb-20 md:pb-24 xl:pb-32">
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 origin-[54%_100%] scale-[1.32]">
            <Image
              src="/img/footer.webp"
              alt=""
              fill
              sizes="140vw"
              className="object-cover object-center"
              data-anim="foot-img"
            />
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(201%_100%_at_50%_100%,#1f1915_35%,rgb(31_25_21/0.32)_100%)]" />
        </div>

        <div
          className={`${SHELL} relative flex flex-col items-start justify-end gap-12 md:gap-16 xl:gap-24`}
        >
          <a
            href={`mailto:${EMAIL}`}
            className="font-display text-[clamp(2rem,8vw,6rem)] leading-none tracking-[-0.01em] text-white underline [text-underline-position:from-font]"
            data-anim="email"
          >
            {EMAIL}
          </a>

          <div className="flex w-full flex-col gap-8">
            <div className="flex w-full flex-col gap-8 md:flex-row md:gap-24">
              <div className="flex flex-1 flex-col gap-4">
                <Wordmark />
                <p className={FOOT_TEXT}>{t.address}</p>
              </div>
              {/* The Figma leaves this column empty; the language switch takes it. */}
              <div className="flex flex-1 items-start">
                <LangSwitch />
              </div>
            </div>
            <p className={FOOT_TEXT}>{t.rights}</p>
          </div>
        </div>
      </footer>
    </>
  )
}
