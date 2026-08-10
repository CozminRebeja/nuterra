/**
 * The lockup. `mark` adds the leaf glyph with the name stacked beside it, as
 * the header carries it; without it the name stays on one line for the footer.
 */
export function Wordmark({
  mark = false,
  className = "",
}: {
  mark?: boolean
  className?: string
}) {
  if (!mark)
    return (
      <p
        className={`font-mark text-[1.75rem] leading-8 text-white lg:text-[34.286px] ${className}`}
      >
        <span className="font-semibold">Nuterra</span>
        <span className="font-normal">Group</span>
      </p>
    )

  return (
    <div className={`flex items-center gap-3 text-[#fefcf7] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/mark.svg" alt="" className="h-10 w-auto lg:h-14" />
      <span className="flex flex-col leading-none">
        <span className="font-mark text-[1.5rem] font-semibold lg:text-[35.578px]">
          Nuterra
        </span>
        <span className="text-[0.75rem] font-light lg:text-[17.789px]">
          Group
        </span>
      </span>
    </div>
  )
}
