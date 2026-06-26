import Section from "./Section";
import { experience } from "@/data/resume";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <ol className="relative border-l border-border">
        {experience.map((job) => (
          <li key={job.company + job.period} className="mb-10 ml-6 last:mb-0">
            <span className="absolute -left-[7px] mt-2 h-3 w-3 rounded-full border-2 border-background bg-accent" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold">
                {job.role}{" "}
                <span className="text-accent">· {job.company}</span>
              </h3>
              <span className="text-sm text-muted">{job.period}</span>
            </div>
            <p className="mt-0.5 text-sm text-muted">{job.location}</p>
            <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 text-muted">
              {job.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
