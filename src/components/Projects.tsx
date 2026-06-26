import Section from "./Section";
import { projects } from "@/data/resume";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Selected work">
      <p className="-mt-4 mb-8 max-w-2xl text-sm text-muted">
        Production products I contributed to. Source code is proprietary to each
        employer; descriptions reflect my individual contributions.
      </p>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.name}
            className="flex flex-col rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent/60"
          >
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-lg font-semibold">{project.name}</h3>
              <span className="shrink-0 text-xs text-muted">
                {project.context}
              </span>
            </div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
              {project.blurb}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md bg-background px-2.5 py-1 text-xs text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
