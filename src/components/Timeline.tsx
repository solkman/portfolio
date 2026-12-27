import { type PathPoint } from "./Path";

type TimelineProps = {
  points: PathPoint[];
  activeIndex: number;
  onSelect: (index: number) => void;
};

export default function Timeline({
  points,
  activeIndex,
  onSelect,
}: TimelineProps) {
  return (
    <ol className="mb-8 flex overflow-x-auto">
      {points.map((point, index) => {
        const isActive = index === activeIndex;

        return (
          <li
            key={point.label}
            className="relative min-w-28 flex-1 not-last:after:absolute not-last:after:left-1/2 not-last:after:top-4.75 not-last:after:h-0.5 not-last:after:w-full not-last:after:bg-line"
          >
            <button
              type="button"
              aria-pressed={isActive}
              onMouseEnter={() => onSelect(index)}
              onFocus={() => onSelect(index)}
              onClick={() => onSelect(index)}
              className="relative z-10 flex w-full cursor-pointer flex-col items-center gap-1 rounded-lg py-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
            >
              <span className="mb-2 flex size-6 items-center justify-center">
                <span
                  className={`rounded-full border-2 border-accent transition-all duration-300 ${
                    isActive ? "size-6 bg-accent" : "size-4.5 bg-bg"
                  }`}
                />
              </span>
              <span className="font-mono text-sm text-accent">
                {point.year}
              </span>
              <span
                className={`font-display text-lg font-bold transition-colors duration-300 md:text-xl ${
                  isActive ? "text-heading" : "text-muted"
                }`}
              >
                {point.label}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
