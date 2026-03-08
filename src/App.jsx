export default function ArpitaPortfolio() {
  const featured = [
    "Full-Stack Development",
    "Machine Learning",
    "Backend Engineering",
  ];

  const capabilities = [
    {
      eyebrow: "Machine Learning & Intelligence",
      title: "Built with a practical engineering mindset.",
      description:
        "I build AI and ML projects focused on usable outcomes — from NLP moderation systems and fraud detection workflows to semantic understanding, classification, and data-driven problem solving.",
      tags: ["Python", "Scikit-learn", "NLP", "TensorFlow", "PyTorch"],
    },
    {
      eyebrow: "Software & Web Engineering",
      title: "Designed for performance and clarity.",
      description:
        "I develop clean web applications and backend systems using React, ASP.NET Core, REST APIs, SQL, and structured development practices that fit real production-style work.",
      tags: ["React", "ASP.NET Core", "REST APIs", "SQL Server", "GitHub"],
    },
  ];

  const journey = [
    {
      period: "Jun 2025 — Jul 2025",
      title: "Software Intern",
      org: "Jharnet at JAPIT",
      description:
        "Engineered a full-stack data management system using ASP.NET Core MVC, C#, SQL Server, Razor Views, and Entity Framework Core for digital workflow management.",
    },
    {
      period: "2024 — Present",
      title: "Project Builder & Problem Solver",
      org: "Independent Projects",
      description:
        "Built projects across ML, web development, and embedded systems while strengthening DSA, backend engineering, and practical software development skills.",
    },
  ];

  const projects = [
    {
      title: "Reddit Rule Violation Detector",
      subtitle: "NLP + ML",
      description:
        "Developed an AI moderation system using semantic embeddings, multilingual text analysis, and vector similarity search for real-time rule violation detection.",
      highlights: [
        "Semantic embeddings and similarity search",
        "87% classification accuracy across multilingual datasets",
        "Hybrid rule engine for real-time monitoring",
      ],
    },
    {
      title: "Netflix-Inspired Streaming Platform",
      subtitle: "React SPA",
      description:
        "Built a responsive streaming-style web platform with authentication, scalable component architecture, REST API integration, and improved rendering performance.",
      highlights: [
        "Dynamic UI and authentication flow",
        "Reduced page load latency by 40%",
        "Responsive design for cross-device compatibility",
      ],
    },
    {
      title: "Fraud Detection System",
      subtitle: "ML Classification",
      description:
        "Created a machine learning fraud detection workflow using preprocessing, model training, evaluation metrics, and classification analysis for transaction monitoring.",
      highlights: [
        "End-to-end ML workflow",
        "Confusion matrix and classification report evaluation",
        "Training stability and feature preparation improvements",
      ],
    },
    {
      title: "8051 LCD & Embedded Projects",
      subtitle: "Embedded Systems",
      description:
        "Worked on 8051 microcontroller projects involving LCD interfacing, push buttons, LED control, and low-level debugging of timing-sensitive assembly code.",
      highlights: [
        "LCD and LED-based hardware projects",
        "Assembly-level debugging",
        "Strong low-level programming fundamentals",
      ],
    },
  ];

  const links = {
    github: "https://github.com/arpitakumar2003-spec",
    linkedin: "https://www.linkedin.com/in/arpita-kumar-5ab0a92b8",
    email: "mailto:arpitakumar2003@gmail.com",
    resume:
      "https://drive.google.com/file/d/1aFZou6MK4Jnzbm2UjlDxwV-pXvz3HJ05/view?usp=drivesdk",
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#040404] text-white">
      <div className="fixed inset-0 -z-20 bg-black" />
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(255,115,0,0.16),transparent_22%),radial-gradient(circle_at_20%_80%,rgba(255,115,0,0.08),transparent_24%),linear-gradient(to_bottom,#050505,#000000)]" />
      <div className="fixed inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.04]" />

      <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-orange-500/35 bg-orange-500/10 text-lg font-black text-orange-400 shadow-[0_0_30px_rgba(255,115,0,0.15)]">
              A
            </div>
            <div className="text-2xl font-black tracking-tight">
              ARPITA<span className="text-orange-500">.</span>
            </div>
          </a>

          <div className="hidden items-center gap-10 text-[11px] font-bold uppercase tracking-[0.24em] text-white/55 md:flex">
            <a href="#about" className="transition hover:text-orange-400">
              About
            </a>
            <a href="#experience" className="transition hover:text-orange-400">
              Journey
            </a>
            <a href="#projects" className="transition hover:text-orange-400">
              Work
            </a>
            <a href="#contact" className="transition hover:text-orange-400">
              Contact
            </a>
          </div>
        </div>
      </nav>

      <section className="relative mx-auto max-w-7xl px-6 pb-24 pt-14 md:pb-32 md:pt-24">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-8 flex flex-wrap items-center justify-center gap-4">
            <div className="rounded-full border border-orange-500/30 bg-orange-500 px-5 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white shadow-[0_0_30px_rgba(255,115,0,0.28)]">
              Open to Software Roles
            </div>
            <div className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white/65">
              Internships & Full-Time Opportunities
            </div>
          </div>

          <div className="relative inline-block">
            <div className="absolute inset-0 blur-3xl bg-orange-500/10" />
            <h1 className="relative text-6xl font-black uppercase leading-[0.85] tracking-[-0.05em] sm:text-7xl md:text-[9rem]">
              <span className="block text-white">ARPITA</span>
              <span className="block text-orange-500">KUMAR</span>
            </h1>
          </div>

          <p className="mx-auto mt-8 max-w-4xl text-lg font-medium leading-9 text-white/85 md:text-2xl">
            <span className="border-b border-white/35 pb-1">
              Full-Stack Development
            </span>
            <span className="mx-3 text-white/35">/</span>
            <span className="border-b border-white/35 pb-1">
              Machine Learning
            </span>
            <span className="mx-3 text-white/35">/</span>
            <span className="border-b border-white/35 pb-1">
              Backend Engineering
            </span>
          </p>

          <p className="mx-auto mt-8 max-w-3xl text-base leading-8 text-white/55 md:text-xl md:leading-10">
            Building software and projects that are practical, clean, and
            actually useful.
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
            <a
              href="#projects"
              className="rounded-2xl bg-orange-500 px-8 py-4 text-base font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-orange-400 hover:shadow-[0_12px_40px_rgba(255,115,0,0.22)]"
            >
              View My Work →
            </a>
            <a
              href={links.resume}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-white/10 bg-white/[0.03] px-8 py-4 text-base font-semibold text-white/80 transition duration-300 hover:border-white/20 hover:bg-white/[0.06]"
            >
              Resume
            </a>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-6 text-[11px] font-bold uppercase tracking-[0.22em] text-white/35">
            {featured.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-orange-500" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        className="mx-auto max-w-7xl px-6 py-10 md:py-20"
      >
        <div className="mb-14 flex items-center gap-4">
          <div className="h-px w-12 bg-orange-500" />
          <div className="text-sm font-bold uppercase tracking-[0.22em] text-orange-500">
            About & Expertise
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          {capabilities.map((item) => (
            <div
              key={item.title}
              className="group rounded-[2rem] border border-white/8 bg-white/[0.02] p-8 transition duration-300 hover:border-orange-500/20 hover:bg-white/[0.03]"
            >
              <div className="mb-6 text-xs font-bold uppercase tracking-[0.22em] text-orange-500">
                {item.eyebrow}
              </div>

              <h2 className="max-w-lg text-4xl font-black uppercase leading-tight tracking-tight md:text-5xl">
                {item.title}
              </h2>

              <p className="mt-8 max-w-2xl text-base leading-8 text-white/58 md:text-lg md:leading-9">
                {item.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-black/20 px-4 py-3 text-xs font-bold uppercase tracking-[0.15em] text-white/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="experience"
        className="mx-auto max-w-7xl px-6 py-16 md:py-24"
      >
        <div className="mb-12 flex items-center gap-4">
          <div className="text-2xl text-orange-500">◔</div>
          <h2 className="text-3xl font-black uppercase tracking-tight md:text-5xl">
            Professional Journey
          </h2>
        </div>

        <div className="border-t border-white/8">
          {journey.map((item) => (
            <div
              key={item.title}
              className="grid gap-8 border-b border-white/8 py-12 md:grid-cols-[260px_1fr] md:gap-12 md:py-16"
            >
              <div className="text-sm font-bold uppercase tracking-[0.25em] text-white/28 md:text-base">
                {item.period}
              </div>

              <div>
                <h3 className="text-3xl font-black tracking-tight md:text-5xl">
                  {item.title}
                </h3>
                <div className="mt-3 text-xl font-bold text-orange-500 md:text-2xl">
                  {item.org}
                </div>
                <p className="mt-8 max-w-4xl text-base leading-8 text-white/52 md:text-xl md:leading-10">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="projects"
        className="mx-auto max-w-7xl px-6 py-8 md:py-20"
      >
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              Selected Work
            </div>
            <h2 className="text-4xl font-black uppercase tracking-tight md:text-6xl">
              Featured Projects
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-7 text-white/42 md:text-base">
            A few projects that reflect my range across web development,
            machine learning, and systems-level work.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group relative overflow-hidden rounded-[2rem] border border-white/8 bg-white/[0.02] p-8 transition duration-300 hover:-translate-y-1 hover:border-orange-500/30 hover:bg-white/[0.04]"
            >
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-orange-500/10 blur-2xl transition duration-300 group-hover:bg-orange-500/20" />

              <div className="relative">
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
                  {project.subtitle}
                </div>

                <h3 className="mt-4 text-3xl font-black leading-tight tracking-tight md:text-4xl">
                  {project.title}
                </h3>

                <p className="mt-6 text-base leading-8 text-white/58 md:text-lg md:leading-9">
                  {project.description}
                </p>

                <ul className="mt-8 space-y-4">
                  {project.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-white/72"
                    >
                      <span className="mt-2 h-2 w-2 rounded-full bg-orange-500" />
                      <span className="text-sm leading-7 md:text-base md:leading-8">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="mx-auto max-w-7xl px-6 pb-24 pt-16 md:pb-32 md:pt-24"
      >
        <div className="rounded-[2.2rem] border border-white/8 bg-white/[0.02] px-8 py-12 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] md:px-12 md:py-16">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
            <div>
              <div className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
                Contact
              </div>
              <h2 className="text-4xl font-black uppercase tracking-tight md:text-6xl">
                Let’s Build Something Strong.
              </h2>
              <p className="mt-6 max-w-3xl text-base leading-8 text-white/55 md:text-lg md:leading-9">
                I’m currently looking for software engineering, full-stack,
                backend, and ML-focused opportunities where I can contribute
                through practical development skills and strong project
                execution.
              </p>
            </div>

            <div className="flex flex-col gap-4 md:items-end">
              <a
                href={links.email}
                className="text-lg font-semibold text-white transition hover:text-orange-400"
              >
                arpitakumar2003@gmail.com
              </a>

              <a
                href={links.github}
                target="_blank"
                rel="noreferrer"
                className="text-lg font-semibold text-white/70 transition hover:text-orange-400"
              >
                GitHub
              </a>

              <a
                href={links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-lg font-semibold text-white/70 transition hover:text-orange-400"
              >
                LinkedIn
              </a>

              <a
                href={links.resume}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex rounded-2xl bg-orange-500 px-7 py-4 text-base font-bold text-white transition duration-300 hover:bg-orange-400 hover:shadow-[0_12px_40px_rgba(255,115,0,0.22)]"
              >
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}