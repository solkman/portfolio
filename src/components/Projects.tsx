import ProjectCard, { type Project } from "./ProjectCard";
import folkaetImage from "../assets/folkaet.webp";
import alfaItImage from "../assets/alfa-it.webp";
import vtipnejsivyhravaImage from "../assets/vtipnejsivyhrava.webp";

const projects: Project[] = [
  {
    id: "project-vtipnejsivyhrava",
    title: "vtipnejsi-vyhrava.sk",
    description:
      "A Slovak joke site with a cookie-based rating system, built to learn Laravel.",
    role: "Personal project",
    tags: ["Laravel", "PHP", "Tailwind CSS"],
    image: vtipnejsivyhravaImage,
    link: { label: "Visit the site", href: "https://vtipnejsi-vyhrava.sk" },
  },
  {
    id: "project-folkaet",
    title: "Folkaet",
    description:
      "A matchmaking web app. I develop features in React and TypeScript, from design through code review to release.",
    role: "Full-Stack Developer, 2025 to present",
    impact:
      "I work on the Python backend and take responsibility for features from start to finish, including fixing issues before releases. I'm part of a small agile team with weekly planning and reviews.",
    tags: ["React", "TypeScript", "Python"],
    image: folkaetImage,
  },
  {
    id: "project-alfa-it",
    title: "Alfa IT",
    description:
      "An internal information system in C# and .NET Core, used daily by both employees and customers.",
    role: "Software Developer, 2023 to 2024",
    impact:
      "Improved SQL Server schemas and queries to support new business requirements, and turned user feedback into new features and better stability.",
    tags: ["C#", ".NET Core", "Entity Framework", "SQL Server"],
    image: alfaItImage,
  },
];

function Projects() {
  return (
    <section id="projects" className="max-w-7xl mx-auto px-10 py-24">
      <div className="mb-16 flex flex-col gap-3">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          What I've built
        </span>
        <h2 className="font-display text-4xl font-bold tracking-tight text-heading md:text-5xl">
          Selected projects I've worked on
        </h2>
        <p className="max-w-xl leading-relaxed text-muted">
          A few things I've built, at work and on my own.
        </p>
      </div>

      <div>
        {projects.map((project, index) => (
          <ProjectCard key={project.title} {...project} index={index} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
