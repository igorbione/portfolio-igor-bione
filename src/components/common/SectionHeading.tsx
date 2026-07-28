interface SectionHeadingProps {
  kicker: string
  heading: string
  intro?: string
}

export function SectionHeading({ kicker, heading, intro }: SectionHeadingProps) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="font-mono text-sm uppercase tracking-widest text-amber">{kicker}</p>
      <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">{heading}</h2>
      {intro && <p className="mt-4 text-ink/70">{intro}</p>}
    </div>
  )
}
