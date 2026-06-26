import Section from "./Section";
import { profile } from "@/data/resume";

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's work together">
      <div className="rounded-2xl border border-border bg-card p-8 sm:p-10">
        <p className="max-w-2xl text-lg text-muted">
          I&apos;m open to Senior Frontend roles and interesting React / Next.js
          projects. The fastest way to reach me is email — I usually reply
          within a day.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-accent px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
          >
            {profile.email}
          </a>
          <a
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            className="rounded-full border border-border px-6 py-3 font-medium transition-colors hover:bg-background"
          >
            {profile.phone}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border px-6 py-3 font-medium transition-colors hover:bg-background"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </Section>
  );
}
