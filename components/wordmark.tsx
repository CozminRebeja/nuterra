export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <p
      className={`font-mark text-[1.75rem] leading-8 text-white lg:text-[34.286px] ${className}`}
    >
      <span className="font-semibold">Nuterra</span>
      <span className="font-normal">Group</span>
    </p>
  )
}
