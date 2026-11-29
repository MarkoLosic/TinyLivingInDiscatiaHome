import { useReveal } from "~/lib/useReveal";

// The site's signature: an architect's dimension line, a measured rule with end ticks.
export function Dimension({ label, className = "" }: { label: string; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`dim ${className}`} role="img" aria-label={label}>
      <span className="dim__line" aria-hidden="true" />
      <span className="dim__label" aria-hidden="true">{label}</span>
      <span className="dim__line" aria-hidden="true" />
    </div>
  );
}
