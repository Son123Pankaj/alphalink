/** Shared eyebrow + title + intro used at the top of every page section. */
export default function SectionHeading({ eyebrow, title, children, centered = false, id }) {
  return (
    <div className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}>
      <p className="text-sm font-semibold text-[var(--accent)]">{eyebrow}</p>
      <h2
        id={id}
        className="mt-2 text-2xl font-bold tracking-tight text-balance text-[var(--text)] sm:text-3xl lg:text-[34px] lg:leading-tight"
      >
        {title}
      </h2>
      {children && (
        <p className="mt-3 text-base leading-relaxed text-pretty text-[var(--muted)]">{children}</p>
      )}
    </div>
  )
}
