import { type PathPoint } from "./Path";

export default function PathCard(activePoint: PathPoint) {
  return (
    <div
      aria-live="polite"
      className="flex min-h-72 flex-col items-start gap-3 rounded-2xl border border-line bg-surface p-8 md:min-h-56"
    >
      {activePoint.period && (
        <span className="font-mono text-sm text-accent">
          {activePoint.period}
        </span>
      )}
      <h3 className="font-display text-3xl font-bold tracking-tight text-heading">
        {activePoint.title}
      </h3>
      <p className="max-w-3xl leading-relaxed text-muted">
        {activePoint.description}
      </p>
      {activePoint.link && (
        <a
          href={activePoint.link.href}
          className="font-semibold text-accent underline decoration-2 underline-offset-4 transition hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {activePoint.link.label}
        </a>
      )}
    </div>
  );
}
