import React, { useEffect, useRef, useState } from "react";
import {
  X,
  Plus,
  Check,
  ArrowUpRight,
  Code2,
  Database,
  Server,
  Layers,
  Terminal,
} from "lucide-react";

const BG_IMAGE_URL =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260729_022513_486985a2-ac8c-4278-91a8-071dcd9fcaff.png&w=1280&q=85";

const SURFACE_TEXTURE_URL =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260729_022513_486985a2-ac8c-4278-91a8-071dcd9fcaff.png&w=1280&q=85";

const FRONT_PORTRAIT_URL = "/Professional me.jpeg";

const MENU_ITEMS = [
  { label: "Projects", href: "#work", meta: "05 Featured Builds" },
  { label: "Full-Stack Overview", href: "#overview", meta: "Architecture & Specs" },
  { label: "Experience", href: "#experience", meta: "Roles & Education" },
  { label: "Contact", href: "#contact", meta: "Links & Profiles" },
];

const SOCIAL_ITEMS = [
  { label: "Portfolio", href: "https://dishapf.netlify.app" },
  { label: "GitHub", href: "https://github.com/disha689" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/disha-soni-a5219330b" },
];

interface FullStackProject {
  id: number;
  code: string;
  title: string;
  role: string;
  year: string;
  featured: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
  linkLabel: string;
  linkUrl: string;
}

const PROJECTS: FullStackProject[] = [
  {
    id: 0,
    code: "PRJ-01 · FLAGSHIP",
    title: "Spendly Expense Tracker",
    role: "Full-Stack Web Application",
    year: "2026",
    featured: true,
    summary:
      "Production full-stack web app enabling users to capture expenses directly from screenshots with automatic saving, reminders, and spending alerts.",
    highlights: [
      "End-to-end expense workflow with automated screenshot-to-entry capture and instant persistence.",
      "Built reminders and alert triggers to help users actively control monthly spend.",
    ],
    stack: ["React.js", "Node.js", "REST APIs", "Tailwind CSS"],
    linkLabel: "Live Demo",
    linkUrl: "https://spendly-2bkp.onrender.com/",
  },
  {
    id: 1,
    code: "PRJ-02 · INFRA & DB",
    title: "MongoDB & Mongo Express Docker Setup",
    role: "Containerized Database Environment",
    year: "2026",
    featured: true,
    summary:
      "Two-container database environment running MongoDB and Mongo Express via Docker Compose on a custom network and Google Cloud Ubuntu VM.",
    highlights: [
      "Single-command reproducible startup using Docker Compose and isolated custom bridge networking.",
      "Deployed and verified on a cloud Ubuntu virtual machine.",
    ],
    stack: ["Docker", "Docker Compose", "MongoDB", "Mongo Express", "GCP Ubuntu VM"],
    linkLabel: "GitHub Repo",
    linkUrl: "https://github.com/disha689/mongo-docker-s",
  },
  {
    id: 2,
    code: "PRJ-03 · BACKEND",
    title: "Modular REST APIs & SQL/NoSQL Layer",
    role: "Backend & Data Modeling",
    year: "2026",
    featured: false,
    summary:
      "Structured backend services and relational/document data schemas designed for predictable API contracts and data integrity.",
    highlights: [
      "Clean separation of routes, controllers, and database access across relational and document stores.",
      "Focused on validation, query reliability, and maintainable TypeScript/JavaScript code.",
    ],
    stack: ["TypeScript", "Node.js", "Express.js", "PostgreSQL", "MySQL", "MongoDB"],
    linkLabel: "GitHub Profile",
    linkUrl: "https://github.com/disha689",
  },
  {
    id: 3,
    code: "PRJ-04 · SYSTEMS",
    title: "150+ Systems Infrastructure & Diagnostics",
    role: "System Administration · The Pinnacle Group",
    year: "2026",
    featured: false,
    summary:
      "Day-to-day monitoring and troubleshooting across 150 systems, resolving DNS, SSL/TLS certificate, and email delivery issues.",
    highlights: [
      "Diagnosed and resolved DNS records, TLS certificate chains, and mail routing faults.",
      "Maintained operational stability alongside team infrastructure monitoring.",
    ],
    stack: ["Linux", "Ubuntu", "DNS", "SSL/TLS", "Email Routing"],
    linkLabel: "LinkedIn",
    linkUrl: "https://www.linkedin.com/in/disha-soni-a5219330b",
  },
  {
    id: 4,
    code: "PRJ-05 · WORKFLOWS",
    title: "Automation Scripts & AI Engineering",
    role: "DevOps & Workflow Automation",
    year: "2025",
    featured: false,
    summary:
      "Automation scripts, Git/GitHub release workflows, and AI-assisted development pipelines built during DevOps internship at Linux World Pvt. Ltd.",
    highlights: [
      "Automated repetitive tasks with scripting across Linux and Git workflows.",
      "Integrated AI coding tools to speed up prototyping and code review.",
    ],
    stack: ["Bash / Scripting", "Git", "GitHub", "Linux", "AI Dev Tools"],
    linkLabel: "Portfolio",
    linkUrl: "https://dishapf.netlify.app",
  },
];

interface MilestoneItem {
  id: string;
  shortName: string;
  tag: string;
  title: string;
  org: string;
  period: string;
  summary: string;
  icon: React.ComponentType<{ className?: string }>;
}

const MILESTONES: MilestoneItem[] = [
  {
    id: "pinnacle",
    shortName: "SYSADMIN",
    tag: "INTERNSHIP · STIPEND",
    title: "System Administrator Intern",
    org: "The Pinnacle Group · Jaipur",
    period: "May 2026 – Present",
    summary:
      "Supporting 150 systems as part of a team—monitoring infrastructure and resolving DNS, certificate, and email issues.",
    icon: Server,
  },
  {
    id: "linuxworld",
    shortName: "DEVOPS",
    tag: "INTERNSHIP",
    title: "DevOps Intern",
    org: "Linux World Pvt. Ltd. · Jaipur",
    period: "Jun 2025 – Aug 2025",
    summary:
      "Built projects with AI tools, practised automation scripting, and worked with Linux, Git, deployment workflows, and ML basics.",
    icon: Terminal,
  },
  {
    id: "btech",
    shortName: "B.TECH 8.9",
    tag: "DEGREE",
    title: "B.Tech in Computer Science & Engineering",
    org: "Arya College of Engineering & IT",
    period: "CGPA: 8.9",
    summary:
      "Strong CS fundamentals across JavaScript, TypeScript, Python, SQL, React.js, Node.js, PostgreSQL, MySQL, and MongoDB.",
    icon: Layers,
  },
  {
    id: "fullstack",
    shortName: "FULL-STACK",
    tag: "CORE STACK",
    title: "React.js · TypeScript · Node.js",
    org: "Web Apps & REST APIs",
    period: "Production Focus",
    summary:
      "Responsive interfaces, state management, REST endpoints, and end-to-end feature delivery.",
    icon: Code2,
  },
  {
    id: "data",
    shortName: "DATABASES",
    tag: "DATA LAYER",
    title: "PostgreSQL · MySQL · MongoDB",
    org: "Relational & Document Stores",
    period: "Schema & Queries",
    summary:
      "Relational tables, SQL queries, and containerized MongoDB deployments.",
    icon: Database,
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<number>(0);
  const [shortlisted, setShortlisted] = useState<number[]>([0, 1]);

  const workRef = useRef<HTMLElement | null>(null);
  const expRef = useRef<HTMLElement | null>(null);
  const [workVisible, setWorkVisible] = useState(false);
  const [expVisible, setExpVisible] = useState(false);

  const [slots, setSlots] = useState<(MilestoneItem | null)[]>([
    MILESTONES[0],
    MILESTONES[1],
    MILESTONES[2],
  ]);
  const [copiedNote, setCopiedNote] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === workRef.current) setWorkVisible(true);
            if (entry.target === expRef.current) setExpVisible(true);
          }
        });
      },
      { threshold: 0.14 }
    );

    if (workRef.current) observer.observe(workRef.current);
    if (expRef.current) observer.observe(expRef.current);

    return () => observer.disconnect();
  }, []);

  const toggleShortlist = (id: number) => {
    setShortlisted((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const assignMilestone = (item: MilestoneItem) => {
    const emptyIndex = slots.findIndex((s) => s === null);
    const targetIndex = emptyIndex !== -1 ? emptyIndex : 0;
    const updated = [...slots];
    updated[targetIndex] = item;
    setSlots(updated);
  };

  const clearSlot = (index: number) => {
    const updated = [...slots];
    updated[index] = null;
    setSlots(updated);
  };

  const activeProject = PROJECTS.find((p) => p.id === selectedId) ?? PROJECTS[0];
  const filledSlots = slots.filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#f3f2ef] font-hn text-[#141414] selection:bg-[#141414] selection:text-[#f3f2ef]">
      {/* FIRST VIEWPORT: FULL-STACK EDITORIAL HERO */}
      <section className="relative h-dvh w-full overflow-hidden bg-[#111111] text-cream">
        <img
          src={BG_IMAGE_URL}
          alt=""
          className="anim-fade-in absolute inset-0 h-full w-full object-cover opacity-80"
        />

        <div
          aria-hidden="true"
          className="anim-fade-up pointer-events-none absolute inset-x-0 top-[16vh] z-10 overflow-hidden sm:top-[14vh]"
          style={{ animationDelay: "400ms" }}
        >
          <div className="marquee flex w-max whitespace-nowrap font-hn text-[16vh] leading-none text-cream sm:text-[26vh]">
            <span className="pr-[6vw]">Disha &mdash; Soni&nbsp;</span>
            <span className="pr-[6vw]">Disha &mdash; Soni&nbsp;</span>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="anim-line pointer-events-none absolute inset-x-6 bottom-22 z-10 h-px bg-cream/60 sm:inset-x-10 sm:bottom-28"
        />

        <footer className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-end justify-between px-6 pb-5 font-hn text-xs leading-relaxed text-cream sm:px-10 sm:pb-8 sm:text-sm">
          <div className="anim-fade-up" style={{ animationDelay: "1100ms" }}>
            <p className="font-medium">Full-Stack Developer</p>
            <p className="text-cream/80">React · TypeScript · Node.js</p>
            <p className="text-cream/80">B.Tech CSE · CGPA 8.9</p>
          </div>

          <div className="anim-fade-up text-right" style={{ animationDelay: "1250ms" }}>
            <p className="font-medium">Spendly &amp; Backend Systems</p>
            <p className="text-cream/80">Jaipur, India</p>
          </div>
        </footer>

        <img
          src={FRONT_PORTRAIT_URL}
          alt="Disha Soni"
          className="anim-rise-in pointer-events-none absolute inset-0 z-20 h-full w-full object-cover object-top"
        />

        <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-6 pt-6 sm:px-10 sm:pt-8">
          <a
            href="#"
            className="anim-fade-up font-hn text-lg tracking-wide text-cream transition-opacity duration-300 hover:opacity-65"
            style={{ animationDelay: "700ms" }}
          >
            Disha Soni
          </a>

          <div className="flex items-center gap-6">
            <a
              href="#work"
              className="anim-fade-up hidden rounded-full border border-cream/30 bg-[#141414]/45 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-cream backdrop-blur-md transition hover:bg-cream hover:text-[#141414] sm:inline-flex"
              style={{ animationDelay: "800ms" }}
            >
              Projects
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="anim-fade-up inline-flex items-center gap-2.5 rounded-full border border-cream/35 bg-[#141414]/55 px-4 py-2 font-mono text-xs uppercase tracking-widest text-cream backdrop-blur-md transition hover:bg-cream hover:text-[#141414]"
              style={{ animationDelay: "900ms" }}
            >
              <span>Menu</span>
              <span className="flex flex-col gap-1">
                <span className="h-px w-4 bg-current" />
                <span className="h-px w-4 bg-current" />
              </span>
            </button>
          </div>
        </header>
      </section>

      {/* SLIDE-OUT NAVIGATION MENU DRAWER */}
      <div
        className={`fixed inset-0 z-50 ${
          menuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className={`fixed inset-0 bg-[#141414]/45 backdrop-blur-xs transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          className={`fixed top-0 right-0 flex h-full w-full max-w-md flex-col justify-between border-l border-[#141414]/15 bg-[#f3f2ef]/92 p-8 text-[#141414] shadow-2xl backdrop-blur-xl transition-transform duration-500 sm:p-10 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
          style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
        >
          <div className="flex items-center justify-between border-b border-[#141414]/15 pb-5">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#141414]/65">
              Navigation Menu
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#141414]/20 text-[#141414] transition hover:bg-[#141414] hover:text-[#f3f2ef]"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="my-auto flex flex-col gap-5 py-8">
            {MENU_ITEMS.map((item, idx) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-baseline justify-between border-b border-[#141414]/10 pb-3 transition"
              >
                <span className="font-hn text-2xl tracking-tight text-[#141414] transition-transform duration-300 group-hover:translate-x-1.5 sm:text-3xl">
                  <span className="mr-3 font-mono text-xs text-[#141414]/50">
                    0{idx + 1}
                  </span>
                  {item.label}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#141414]/60">
                  {item.meta}
                </span>
              </a>
            ))}
          </nav>

          <div className="border-t border-[#141414]/15 pt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#141414]/60">
              Profiles &amp; Links
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {SOCIAL_ITEMS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-1 rounded-full border border-[#141414]/20 bg-white/60 px-3.5 py-1.5 font-mono text-xs text-[#141414] backdrop-blur-md transition hover:bg-[#141414] hover:text-[#f3f2ef]"
                >
                  {s.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* DEDICATED PROJECTS SECTION ON LIGHT NEUTRAL GLASS SURFACE */}
      <section
        id="work"
        ref={workRef}
        className="relative min-h-svh w-full overflow-hidden border-t border-[#141414]/10 px-6 py-20 sm:px-10 sm:py-28"
      >
        <img
          src={SURFACE_TEXTURE_URL}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#f3f2ef]/85 backdrop-blur-md"
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 border-b border-[#141414]/15 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#141414]/60">
                Full-Stack &amp; Engineering Showcase
              </p>
              <h2 className="disp mt-2 text-4xl text-[#141414] sm:text-6xl lg:text-7xl">
                <span className={`line-mask ${workVisible ? "revealed" : ""}`}>
                  <span>SELECTED</span>
                </span>
                <span className={`line-mask ${workVisible ? "revealed" : ""}`}>
                  <span style={{ transitionDelay: "80ms" }}>PROJECTS</span>
                </span>
              </h2>
            </div>

            <p className="max-w-sm font-mono text-xs leading-relaxed text-[#141414]/75 sm:text-sm">
              Focused on full-stack web applications, RESTful backends, and structured data
              workflows. Select any project to inspect its architecture frame.
            </p>
          </div>

          {/* HIGHLIGHTED FEATURED FRAME (SPENDLY + ACTIVE PROJECT INSPECTOR) */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-3xl border border-[#141414]/20 bg-white/65 p-6 shadow-sm backdrop-blur-xl sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full border border-[#141414]/20 bg-[#141414] px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-[#f3f2ef]">
                  {activeProject.code}
                </span>
                <span className="font-mono text-xs text-[#141414]/65">
                  {activeProject.role} · {activeProject.year}
                </span>
              </div>

              <h3 className="mt-5 font-hn text-3xl font-semibold tracking-tight text-[#141414] sm:text-4xl">
                {activeProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#141414]/85 sm:text-base">
                {activeProject.summary}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-[#141414]/10 pt-5 text-sm text-[#141414]/85">
                {activeProject.highlights.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#141414]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#141414]/15 bg-[#f3f2ef]/80 px-3 py-1 font-mono text-[11px] font-medium text-[#141414]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#141414]/10 pt-5">
                <a
                  href={activeProject.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-6 py-3 font-mono text-xs uppercase tracking-wider text-[#f3f2ef] transition hover:opacity-85"
                >
                  {activeProject.linkLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={() => toggleShortlist(activeProject.id)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#141414]/25 bg-white/70 px-4 py-2.5 font-mono text-xs text-[#141414] backdrop-blur-md transition hover:bg-[#141414] hover:text-[#f3f2ef]"
                >
                  {shortlisted.includes(activeProject.id) ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Shortlisted</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5" />
                      <span>Shortlist Build</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* PROJECT INDEX CARDS IN GLASS GRID */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              {PROJECTS.map((proj) => {
                const isSelected = proj.id === selectedId;
                return (
                  <div
                    key={proj.id}
                    onClick={() => setSelectedId(proj.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(proj.id);
                      }
                    }}
                    className={`cursor-pointer rounded-2xl border p-4 transition-all duration-200 backdrop-blur-lg ${
                      isSelected
                        ? "border-[#141414] bg-white/85 shadow-md"
                        : "border-[#141414]/15 bg-white/50 hover:border-[#141414]/40 hover:bg-white/70"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#141414]/65">
                        {proj.code}
                      </span>
                      <a
                        href={proj.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-[#141414]/75 underline underline-offset-4 hover:text-[#141414]"
                      >
                        {proj.linkLabel}
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>

                    <h4 className="mt-1.5 font-hn text-lg font-semibold text-[#141414]">
                      {proj.title}
                    </h4>

                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#141414]/75">
                      {proj.summary}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FULL-STACK OVERVIEW & EXPERIENCE ON SAME LIGHT NEUTRAL GLASS SURFACE */}
      <section
        id="overview"
        className="relative w-full overflow-hidden border-t border-[#141414]/10 px-6 py-20 sm:px-10 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#eeece7]/90 backdrop-blur-md"
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-[#141414]/15 bg-white/60 p-6 backdrop-blur-xl">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#141414]/60">
                01 · FRONTEND &amp; UI
              </p>
              <h3 className="mt-2 font-hn text-xl font-semibold text-[#141414]">
                React.js &amp; TypeScript
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#141414]/80 sm:text-sm">
                Component-driven interfaces, clean state flows, and responsive layouts built with
                modern TypeScript and CSS utilities.
              </p>
            </div>

            <div className="rounded-3xl border border-[#141414]/15 bg-white/60 p-6 backdrop-blur-xl">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#141414]/60">
                02 · BACKEND &amp; APIS
              </p>
              <h3 className="mt-2 font-hn text-xl font-semibold text-[#141414]">
                Node.js &amp; REST Services
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#141414]/80 sm:text-sm">
                Server-side business logic, reminders and alerts workflows, and structured API
                integration for web applications.
              </p>
            </div>

            <div className="rounded-3xl border border-[#141414]/15 bg-white/60 p-6 backdrop-blur-xl">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#141414]/60">
                03 · DATABASES &amp; OPS
              </p>
              <h3 className="mt-2 font-hn text-xl font-semibold text-[#141414]">
                SQL, MongoDB &amp; Systems
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#141414]/80 sm:text-sm">
                PostgreSQL, MySQL, and MongoDB setups alongside practical Linux troubleshooting and
                containerized environments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE & INTERACTIVE 3-SLOT STACK ON SAME LIGHT NEUTRAL GLASS SURFACE */}
      <section
        id="experience"
        ref={expRef}
        className="relative min-h-svh w-full overflow-hidden border-t border-[#141414]/10 px-6 py-20 sm:px-10 sm:py-28"
      >
        <img
          src={SURFACE_TEXTURE_URL}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#f3f2ef]/88 backdrop-blur-md"
        />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <h2 className="disp text-4xl text-[#141414] sm:text-6xl lg:text-7xl">
              <span className={`line-mask ${expVisible ? "revealed" : ""}`}>
                <span>EXPERIENCE &amp;</span>
              </span>
              <span className={`line-mask ${expVisible ? "revealed" : ""}`}>
                <span
                  style={{ transitionDelay: "80ms" }}
                  className="inline-flex items-center gap-3"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#141414]/20 bg-white/80 text-[0.82em] text-[#141414] backdrop-blur-md sm:h-16 sm:w-16">
                    3
                  </span>
                  <span>CORE</span>
                </span>
              </span>
              <span className={`line-mask ${expVisible ? "revealed" : ""}`}>
                <span style={{ transitionDelay: "160ms" }}>PILLARS</span>
              </span>
            </h2>

            <p className="mt-5 max-w-md font-mono text-xs leading-relaxed text-[#141414]/75 sm:text-sm">
              Select any role, degree, or stack card below to inspect it inside the 3-slot glass
              panel.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              {MILESTONES.map((item) => {
                const Icon = item.icon;
                const activeCount = slots.filter((s) => s?.id === item.id).length;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => assignMilestone(item)}
                    className="group flex flex-col items-center rounded-2xl border border-[#141414]/15 bg-white/60 p-3.5 text-center backdrop-blur-lg transition hover:-translate-y-0.5 hover:border-[#141414]/40 hover:bg-white/85"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#141414]/15 bg-[#f3f2ef] text-[#141414]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="mt-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#141414]">
                      {item.shortName}
                    </span>
                    <span className="mt-1 font-mono text-[10px] text-[#141414]/60">
                      {activeCount > 0 ? `In Slot (${activeCount})` : "+ Add"}
                    </span>
                  </button>
                );
              })}
            </div>

            <div id="contact" className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                disabled={filledSlots < 3}
                onClick={() => {
                  setCopiedNote(true);
                  setTimeout(() => setCopiedNote(false), 1800);
                }}
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[#141414] px-6 font-mono text-xs uppercase tracking-wider text-[#f3f2ef] transition hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {filledSlots < 3 ? (
                  `Select ${3 - filledSlots} more`
                ) : copiedNote ? (
                  "Profile Ready"
                ) : (
                  <>
                    <span>Disha Soni · CGPA 8.9</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </>
                )}
              </button>

              <div className="flex flex-wrap gap-4 font-mono text-xs uppercase tracking-wider text-[#141414]/80">
                {SOCIAL_ITEMS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 transition hover:text-[#141414]"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
            {slots.map((slot, idx) => (
              <div
                key={idx}
                className={`flex min-h-48 flex-col justify-between rounded-3xl border border-[#141414]/15 bg-white/65 p-5 shadow-xs backdrop-blur-xl ${
                  idx === 0 ? "sm:col-span-2" : ""
                }`}
              >
                {slot ? (
                  <div className="flex h-full flex-col justify-between">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[#141414]/15 bg-[#f3f2ef]/90 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#141414]">
                        {slot.tag} · {slot.period}
                      </span>
                      <button
                        type="button"
                        onClick={() => clearSlot(idx)}
                        aria-label="Clear slot"
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-[#141414]/20 font-mono text-xs text-[#141414] transition hover:bg-[#141414] hover:text-[#f3f2ef]"
                      >
                        ×
                      </button>
                    </div>

                    <div className="mt-3">
                      <h3 className="font-hn text-base font-semibold text-[#141414] sm:text-lg">
                        {slot.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-[#141414]/65">{slot.org}</p>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#141414]/85 sm:text-sm">
                        {slot.summary}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center py-6 text-center">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#141414]/25 font-mono text-sm text-[#141414]">
                      +
                    </span>
                    <p className="mt-2.5 font-mono text-[11px] uppercase tracking-widest text-[#141414]/55">
                      Empty Slot
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <footer className="relative z-10 mx-auto mt-20 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-[#141414]/15 pt-6 font-mono text-xs text-[#141414]/65 sm:flex-row">
          <span>© 2026 DISHA SONI · JAIPUR</span>
          <span>FULL-STACK WEB · APIs · DATABASES</span>
        </footer>
      </section>
    </div>
  );
}