/**
 * The lockup: the leaf mark with "Nuterra" set beside it. The file overlaps
 * the two (the name starts inside the mark's box), which the negative margin
 * reproduces without needing a second, baked-in SVG.
 */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center text-white ${className}`}>
      {/* Plain <img>: next/image refuses SVG without dangerouslyAllowSVG. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/mark.svg" alt="" aria-hidden className="h-12 w-auto" />
      <span className="-ml-1.5 font-display text-[2rem] leading-none font-semibold tracking-[-0.04em]">
        Nuterra
      </span>
    </span>
  )
}
