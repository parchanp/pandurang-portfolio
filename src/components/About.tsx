import Section from "./Section";
import { profile } from "@/data/resume";

const stats = [
  { value: profile.yearsExperience, label: "Years experience" },
  { value: "6", label: "Companies shipped for" },
  { value: "∞", label: "Core Web Vitals tuned" },
];

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="A bit about me">
      <div className="grid gap-10 md:grid-cols-3">
        <p className="text-lg leading-relaxed text-muted md:col-span-2">
          {profile.summary}
        </p>
        <ul className="flex flex-col gap-4">
          {stats.map((s) => (
            <li
              key={s.label}
              className="rounded-xl border border-border bg-card px-5 py-4"
            >
              <div className="text-2xl font-bold text-accent">{s.value}</div>
              <div className="text-sm text-muted">{s.label}</div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
