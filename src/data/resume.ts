export const profile = {
  name: "Pandurang Parchande",
  title: "Senior Frontend Engineer",
  location: "Pune, India",
  email: "pandurangparchande@gmail.com",
  phone: "+91 77091 94526",
  linkedin: "https://www.linkedin.com/in/pandurang-parchande-8b7752167/",
  summary:
    "Results-driven Senior Frontend Engineer with 5.5 years of experience architecting scalable, high-performance web applications. Deep expertise across the modern JavaScript ecosystem — Next.js, React, and TypeScript — with a strong track record of optimizing user experiences and leading UI development in fast-paced Agile teams.",
  yearsExperience: "5.5+",
};

export type SkillGroup = { label: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    label: "Core",
    items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "SASS"],
  },
  {
    label: "Frameworks & UI",
    items: ["React.js", "Next.js", "Tailwind CSS", "Material UI"],
  },
  {
    label: "State & Data",
    items: ["Redux", "Redux Toolkit", "TanStack Query"],
  },
  {
    label: "Tools & Practices",
    items: ["Git & GitHub", "REST APIs", "Firebase", "GTM", "Agile SDLC"],
  },
];

export type Job = {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
};

export const experience: Job[] = [
  {
    company: "CloudBees",
    role: "Sr. Software Engineer — Frontend",
    period: "Mar 2025 — Present",
    location: "Remote",
    highlights: [
      "Architect and develop high-performance, scalable web applications using Next.js and React.",
      "Build responsive, modern UI components with Tailwind CSS for consistent, rapid design execution.",
      "Optimize state management, data fetching, and caching with TanStack Query — significantly improving load times.",
    ],
  },
  {
    company: "Ayanworks",
    role: "Front-End Developer",
    period: "Apr 2024 — Jan 2025",
    location: "Pune, India",
    highlights: [
      "Spearheaded frontend for “EduCreds”, a platform issuing digitally verifiable credentials on blockchain & ledger tech.",
      "Engineered dynamic, highly accessible interfaces with Next.js and React to drive seamless user engagement.",
      "Integrated complex RESTful APIs with backend teams for secure credential issuance and verification workflows.",
    ],
  },
  {
    company: "Monsoonfish (HealthKart, BrightLife Care)",
    role: "Front-End Developer",
    period: "Jan 2023 — Apr 2024",
    location: "Pune, India",
    highlights: [
      "Developed and maintained high-traffic e-commerce platforms — HealthKart, MuscleBlaze, HKVitals — with Next.js, React & SASS.",
      "Implemented analytics tracking (Firebase, Clickstream, GTM) to power business intelligence and user-behavior analysis.",
      "Optimized for Core Web Vitals and SEO, improving search rankings and organic visibility.",
    ],
  },
  {
    company: "eClerx Services Ltd",
    role: "Front-End Developer",
    period: "May 2022 — Dec 2022",
    location: "Pune, India",
    highlights: [
      "Built “Market 360”, a data-driven app enabling brands and retailers to track variant-level insights and revenue growth.",
      "Translated complex client requirements into intuitive interfaces with React and Material UI.",
      "Delivered bug-free production code within strict Agile SDLC cycles.",
    ],
  },
  {
    company: "Amazon Development Centre",
    role: "Assistant Software Engineer",
    period: "Aug 2018 — Sep 2021",
    location: "Pune, India",
    highlights: [
      "Maintained and optimized internal web apps with a focus on bug resolution, cross-browser compatibility, and performance.",
      "Collaborated with senior engineers to troubleshoot complex system issues and streamline functionality.",
      "Built foundational expertise in React and modern JavaScript through hands-on delivery and QA.",
    ],
  },
];

export type Project = {
  name: string;
  blurb: string;
  tags: string[];
  context: string;
};

export const projects: Project[] = [
  {
    name: "EduCreds",
    context: "Ayanworks",
    blurb:
      "Verifiable-credentials platform issuing and managing digital credentials on blockchain & ledger technology, with accessible UI and secure API-driven issuance/verification flows.",
    tags: ["Next.js", "React", "TypeScript", "REST APIs", "Accessibility"],
  },
  {
    name: "HealthKart · MuscleBlaze · HKVitals",
    context: "Monsoonfish",
    blurb:
      "High-traffic e-commerce storefronts optimized for Core Web Vitals and SEO, with full analytics instrumentation (Firebase, Clickstream, GTM) driving business intelligence.",
    tags: ["Next.js", "React", "SASS", "SEO", "GTM", "Firebase"],
  },
  {
    name: "Market 360",
    context: "eClerx",
    blurb:
      "Data-driven analytics application helping brands and retailers track variant-level insights and online revenue growth, built from complex client requirements.",
    tags: ["React", "Material UI", "Data Viz", "Agile"],
  },
  {
    name: "Scalable Web Platform",
    context: "CloudBees",
    blurb:
      "High-performance, scalable web applications with a modern Tailwind component system and finely tuned data fetching/caching via TanStack Query.",
    tags: ["Next.js", "React", "Tailwind CSS", "TanStack Query"],
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];
