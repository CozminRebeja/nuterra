"use client"

import Image from "next/image"
import { Hash, Mail, MapPin, Phone, User } from "lucide-react"

import { LangSwitch, useLang } from "@/components/lang"
import { Motion } from "@/components/motion"
import { Wordmark } from "@/components/wordmark"
import { CERTS, EMAIL, GALLERY } from "@/lib/site"

/** Section title: 64px in the file, tracked -1.28px. */
const HEADING =
  "max-w-[64rem] font-display text-[clamp(2rem,5vw,4rem)] leading-[1.2] font-semibold tracking-[-0.02em]"

/** Display line at the file's 80px, tracked -3.2px. */
const DISPLAY =
  "font-display text-[clamp(2.5rem,6vw,5rem)] leading-none font-semibold tracking-[-0.04em] text-white"

/**
 * Content column. Backgrounds and photography stay full-bleed; everything a
 * visitor reads sits inside this. At the Figma's 1440 the gutter still decides
 * the width (1248px), so the cap only starts binding past ~1472.
 */
const SHELL = "mx-auto w-full max-w-7xl"

/** A round well on the dark green, used for the icon inside the CTA pill. */
const PILL_TINT = "rounded-full bg-black/32 text-white backdrop-blur-sm"

/**
 * The contact pill: label, then the phone glyph in its own green disc. The
 * file draws it identically in the header, the hero and the closing section,
 * only the height changes.
 */
function ContactPill({ small = false }: { small?: boolean }) {
  const { t } = useLang()
  return (
    <a
      href="#contacte"
      className={`inline-flex items-center gap-3.5 rounded-full bg-white pr-0.5 text-base font-medium tracking-[-0.01em] whitespace-nowrap text-[#171717] transition-colors hover:bg-paper ${
        small ? "h-8 pl-0.5 sm:pl-4" : "h-10 pl-4"
      }`}
    >
      {/* Below sm the header has no room for the label; the disc alone stands
          in, so the pill still reads as the same control. */}
      <span className={small ? "hidden sm:inline" : undefined}>{t.cta}</span>
      <span
        className={`grid place-items-center rounded-full bg-moss text-white ${
          small ? "size-7" : "size-[2.3rem]"
        }`}
      >
        <Phone className="size-4" strokeWidth={2} aria-hidden />
      </span>
    </a>
  )
}

/** One "icon + line" contact row, the file's 16px medium at 28px leading. */
function Detail({
  icon: Icon,
  children,
  href,
}: {
  icon: typeof Phone
  children: React.ReactNode
  href?: string
}) {
  const line = (
    <>
      <Icon className="size-4 shrink-0 text-current" aria-hidden />
      <span className="text-base leading-7 font-medium tracking-[-0.025em]">
        {children}
      </span>
    </>
  )
  return href ? (
    <a
      href={href}
      className="flex items-center gap-2 text-muted transition-colors hover:text-ink"
    >
      {line}
    </a>
  ) : (
    <p className="flex items-center gap-2 text-muted">{line}</p>
  )
}

export default function Page() {
  const { lang, t } = useLang()

  return (
    <>
      {/* Remounting on language change lets ScrollTrigger re-measure the new copy. */}
      <Motion key={lang} />

      <header className="absolute inset-x-0 top-0 z-10 gutter py-4">
        <div className={`${SHELL} flex items-center justify-between gap-4`}>
          <a href="#top" aria-label="Nuterra Group">
            <Wordmark />
          </a>
          <div className="flex items-center gap-2">
            <LangSwitch />
            <ContactPill small />
          </div>
        </div>
      </header>

      <main id="top">
        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="relative flex h-[100dvh] min-h-[34rem] items-center justify-center overflow-hidden gutter py-24">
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
            className={`${SHELL} relative flex flex-col items-center gap-8 text-center`}
          >
            <p
              className={`flex h-8 items-center gap-3.5 py-0 pr-0.5 pl-4 text-base leading-none font-medium ${PILL_TINT}`}
              data-anim="hero-eyebrow"
            >
              {t.hero.badge}
              <span className="grid size-[1.6rem] shrink-0 place-items-center overflow-hidden rounded-full bg-black/32">
                <Image
                  src="/img/flag-md.webp"
                  alt=""
                  width={26}
                  height={26}
                  className="size-full object-cover"
                />
              </span>
            </p>

            <div className="flex flex-col items-center gap-4">
              <h1 className={DISPLAY} data-anim="hero-title">
                {t.hero.title[0]}
                <br />
                {t.hero.title[1]}
              </h1>
              <p className="max-w-[38rem] text-[clamp(1rem,1.6vw,1.25rem)] leading-[1.2] text-white/72">
                {t.hero.body}
              </p>
            </div>

            <div data-anim="hero-cta">
              <ContactPill />
            </div>
          </div>
        </section>

        {/* ── The numbers ──────────────────────────────────────── */}
        <section className="bg-bark gutter py-16">
          <dl
            className={`${SHELL} grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4 md:gap-x-16 md:divide-x md:divide-white/16`}
          >
            {t.stats.map((s) => (
              <div key={s.label} className="md:px-8 md:first:pl-0 md:last:pr-0">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="flex items-end gap-2">
                    <span className={`${DISPLAY} font-medium`} data-anim="stat">
                      {s.value}
                    </span>
                    {s.unit && (
                      <span className="font-display text-[clamp(1.25rem,3vw,2.5rem)] leading-[1.2] font-medium tracking-[-0.01em] text-white/72">
                        {s.unit}
                      </span>
                    )}
                  </span>
                  <span className="mt-2.5 block text-[clamp(1rem,1.6vw,1.25rem)] leading-[1.2] text-white/72">
                    {s.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ── The statement ────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-moss gutter py-16 md:py-24">
          {/* Oversized mark bleeding off the right edge, as in the Figma. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/watermark.svg"
            alt=""
            aria-hidden
            className="pointer-events-none absolute -top-[71px] left-[56%] h-[804px] w-auto max-w-none"
          />
          <div className={`${SHELL} relative flex flex-col gap-8`}>
            <h2 className={`${HEADING} text-white`} data-anim="heading">
              {t.statementHeading}
            </h2>
            <div className="max-w-[64rem] text-[clamp(1.25rem,2.6vw,2rem)] leading-[1.5] tracking-[-0.02em] text-white/72">
              <p data-anim="statement">
                {t.statement.split(" ").map((w, i) => (
                  <span key={`${w}-${i}`} className="word">
                    {w}{" "}
                  </span>
                ))}
              </p>
              <p className="mt-6">{t.statementMore}</p>
            </div>
          </div>
        </section>

        {/* ── Produse ──────────────────────────────────────────── */}
        <section className="gutter section-y">
          <div className={`${SHELL} flex flex-col gap-12`}>
            <h2 className={HEADING} data-anim="heading">
              {t.productsHeading}
            </h2>

            <div className="grid gap-4 md:grid-cols-3 md:items-start">
              {t.products.map((p, i) => (
                <div
                  key={p.image}
                  className={i === 1 ? "md:pt-16" : i === 2 ? "md:pt-32" : ""}
                >
                  <article
                    className="relative flex h-[26rem] flex-col justify-end overflow-hidden rounded-2xl bg-card p-6 sm:h-[32rem] lg:h-[600px]"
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

                    <div className="relative flex flex-col gap-2 tracking-[-0.4px]">
                      <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.2] font-medium text-white">
                        {p.name}
                      </h3>
                      <p className="text-[clamp(1rem,1.6vw,1.25rem)] leading-[1.5] text-white/72">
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
            <h2 className={HEADING} data-anim="heading">
              {t.aboutHeading}
            </h2>

            <div className="flex flex-col gap-8 lg:flex-row lg:items-stretch">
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

              <div className="flex flex-col justify-between gap-6 py-6 lg:max-w-[456px] lg:flex-1">
                <div data-anim="about-text">
                  {t.about.map((p, i) => (
                    <p
                      key={p}
                      className={`text-base leading-7 font-medium tracking-[-0.025em] text-ink/72 ${
                        i < t.about.length - 1 ? "mb-6" : ""
                      }`}
                    >
                      {p}
                    </p>
                  ))}
                </div>

                {/* The file tints every certification mark to the bark green,
                    so each one is drawn as a mask rather than as its own art. */}
                <ul className="flex items-center gap-6">
                  {CERTS.map((c) => (
                    <li key={c.src}>
                      <span
                        role="img"
                        aria-label={c.alt}
                        className="block h-20 w-[4.75rem] bg-bark"
                        style={{
                          maskImage: `url(${c.src})`,
                          WebkitMaskImage: `url(${c.src})`,
                          maskSize: "contain",
                          WebkitMaskSize: "contain",
                          maskRepeat: "no-repeat",
                          WebkitMaskRepeat: "no-repeat",
                          maskPosition: "center",
                          WebkitMaskPosition: "center",
                        }}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── Galerie ──────────────────────────────────────────── */}
        <section className="gutter section-y">
          <div className={`${SHELL} flex flex-col items-center gap-12`}>
            <h2 className={`${HEADING} text-center`} data-anim="heading">
              {t.galleryHeading}
            </h2>

            {/* Masonry: CSS columns keep the file's ragged three-column
                rhythm without hand-assigning each photo to a column. */}
            <ul className="w-full columns-1 gap-8 sm:columns-2 lg:columns-3 [&>li]:mb-8">
              {GALLERY.map((g, i) => (
                <li
                  key={g.src}
                  className="relative overflow-hidden rounded-2xl"
                >
                  <Image
                    src={g.src}
                    alt={i === 0 ? t.galleryAlt : ""}
                    width={1400}
                    height={1400}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="w-full object-cover"
                    style={{ aspectRatio: g.aspect }}
                    data-anim="tile"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Contacte ─────────────────────────────────────────── */}
        <section id="contacte" className="scroll-mt-24 gutter section-y">
          <div className={`${SHELL} flex flex-col gap-12`}>
            <h2 className={HEADING} data-anim="heading">
              {t.contactsHeading}
            </h2>

            <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
              <div className="relative h-[18rem] w-full overflow-hidden rounded-3xl sm:h-[24rem] lg:h-[600px] lg:w-[891px] lg:shrink lg:grow-0 lg:basis-[891px]">
                <Image
                  src="/img/map.webp"
                  alt={t.mapAlt}
                  fill
                  sizes="(min-width: 1024px) 891px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col gap-8 py-6 lg:w-[325px] lg:shrink-0">
                <div className="flex flex-col gap-2.5" data-anim="about-text">
                  <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.2] font-medium tracking-[-0.01em]">
                    {t.officeRole}
                  </h3>
                  <div className="flex flex-col gap-1">
                    <Detail icon={MapPin}>{t.address}</Detail>
                    <Detail
                      icon={Phone}
                      href={`tel:${t.contacts[0].phone.replace(/\s/g, "")}`}
                    >
                      {t.contacts[0].phone}
                    </Detail>
                    <Detail icon={Mail} href={`mailto:${EMAIL}`}>
                      {EMAIL}
                    </Detail>
                  </div>
                </div>

                {t.contacts.map((c) => (
                  <div key={c.role} className="flex flex-col gap-2.5">
                    <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.2] font-medium tracking-[-0.01em]">
                      {c.role}
                    </h3>
                    <div className="flex flex-col gap-1">
                      <Detail icon={User}>{c.name}</Detail>
                      <Detail
                        icon={Phone}
                        href={`tel:${c.phone.replace(/\s/g, "")}`}
                      >
                        {c.phone}
                      </Detail>
                      <Detail icon={Mail} href={`mailto:${c.email}`}>
                        {c.email}
                      </Detail>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── Closing section and footer ─────────────────────────── */}
      <footer className="relative flex h-[100dvh] min-h-[34rem] flex-col overflow-hidden gutter py-24 xl:py-32">
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          {/* Bled past the top and bottom so the counter-drift never
              uncovers an edge. */}
          <div
            className="absolute inset-x-0 -inset-y-[8%]"
            data-anim="foot-img"
          >
            <Image
              src="/img/footer.webp"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(32_39_17/0.48)_0%,rgb(32_39_17/0.96)_70%)]" />
        </div>

        <div
          className={`${SHELL} relative flex flex-1 flex-col justify-end gap-16 xl:gap-24`}
        >
          <div className="flex flex-1 flex-col items-start justify-center gap-8 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-4" data-anim="email">
              <h2 className={DISPLAY}>
                {t.outro.title[0]}
                <br />
                {t.outro.title[1]}
              </h2>
              <p className="max-w-[38rem] text-[clamp(1rem,1.6vw,1.25rem)] leading-[1.2] text-white/72">
                {t.outro.body}
              </p>
            </div>
            <ContactPill />
          </div>

          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between md:gap-24">
              <div className="flex flex-col gap-4">
                <Wordmark />
                <div className="flex flex-col gap-1 text-white/72">
                  <p className="flex items-center gap-2">
                    <Hash className="size-4 shrink-0" aria-hidden />
                    <span className="text-base leading-7 tracking-[-0.025em]">
                      {t.idno}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="size-4 shrink-0" aria-hidden />
                    <span className="text-base leading-7 tracking-[-0.025em]">
                      {t.footAddress}
                    </span>
                  </p>
                </div>
              </div>
              <LangSwitch />
            </div>

            <div className="flex flex-col gap-4 text-base leading-7 tracking-[-0.025em] text-white/72 sm:flex-row sm:items-center sm:justify-between">
              <p>{t.rights}</p>
              <nav className="flex items-center gap-4">
                <a href="#" className="transition-colors hover:text-white">
                  {t.privacy}
                </a>
                <a href="#" className="transition-colors hover:text-white">
                  {t.terms}
                </a>
              </nav>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
