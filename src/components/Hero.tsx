import { profile } from "@/data/resume";

export default function Hero() {
  return (
    <section
      id="top"
      className="hero-glow relative overflow-hidden border-b border-border"
    >
      <div className="mx-auto max-w-5xl px-5 py-24 sm:py-32">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Open to Frontend opportunities
        </p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
          Hi, I&apos;m {profile.name.split(" ")[0]}. I build fast, scalable{" "}
          <span className="text-accent">web interfaces</span>.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          {profile.title} with {profile.yearsExperience} years across React,
          Next.js & TypeScript — shipping high-performance products from
          e-commerce at scale to blockchain credential platforms.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="rounded-full bg-accent px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
          >
            View my work
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full border border-border px-6 py-3 font-medium transition-colors hover:bg-card"
          >
            Contact me
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border px-6 py-3 font-medium transition-colors hover:bg-card"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  );
}
