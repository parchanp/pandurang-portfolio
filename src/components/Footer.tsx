import { profile } from "@/data/resume";

export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-5xl px-5 py-10 text-sm text-muted">
      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with Next.js &
          Tailwind CSS.
        </p>
        <a href="#top" className="transition-colors hover:text-foreground">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
