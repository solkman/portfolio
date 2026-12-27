import { useState } from "react";
import PathCard from "./PathCard";
import Timeline from "./Timeline";

export type PathPoint = {
  year: string;
  label: string;
  period?: string;
  title: string;
  description: string;
  link?: { label: string; href: string };
};
const points: PathPoint[] = [
  {
    year: "2020",
    label: "Maquita",
    title: "Where it started",
    description:
      "I looked after the websites and Linux server for Maquita, a Slovak playground company, and started my BSc in Information Technology in Brno.",
  },
  {
    year: "2023",
    label: "Alfa IT",
    period: "2023 to 2024",
    title: "First developer job",
    description:
      "An internal information system in C# and .NET Core, used every day by employees and customers.",
    link: { label: "See the project", href: "#project-alfa-it" },
  },
  {
    year: "2024",
    label: "Denmark",
    title: "New country, new degree",
    description:
      "Finished my BSc at Brno University of Technology with a thesis on a radar altimeter, then moved to Odense for an MSc at SDU.",
  },
  {
    year: "2025",
    label: "Folkaet",
    period: "2025 to present",
    title: "Full-stack at Folkaet",
    description:
      "A matchmaking web app in React, TypeScript and Python, where I take features from design to release.",
    link: { label: "See the project", href: "#project-folkaet" },
  },
  {
    year: "2026",
    label: "MSc",
    period: "2024 to 2026",
    title: "Master's done",
    description:
      "My thesis was on estimating blood flow during CPR from sensor data.",
  },
  {
    year: "Next",
    label: "Your team?",
    title: "This stop isn't on the map yet",
    description:
      "I'm looking for a team in Denmark where I can keep learning and build software people need.",
    link: { label: "Say hello", href: "#contact" },
  },
];

function Path() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePoint = points[activeIndex];

  return (
    <section id="path" className="max-w-7xl mx-auto px-10 py-24">
      <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
        <div className="flex flex-col gap-3">
          <span className="font-mono text-base text-accent">
            How I got here
          </span>
          <h2 className="font-display text-5xl font-black uppercase leading-[0.9] tracking-tighter text-heading">
            The route so far
          </h2>
        </div>
        <div className="flex max-w-md flex-col gap-3 leading-relaxed text-muted">
          <p>
            From a playground company's websites to a master's in Denmark.
          </p>
        </div>
      </div>

      <Timeline
        points={points}
        activeIndex={activeIndex}
        onSelect={setActiveIndex}
      />

      <div
        aria-live="polite"
        className="flex min-h-72 flex-col items-start gap-3 rounded-2xl border border-line bg-surface p-8 md:min-h-56"
      >
        <PathCard {...activePoint} />
      </div>
    </section>
  );
}

export default Path;
