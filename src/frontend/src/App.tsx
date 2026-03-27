import {
  Brain,
  Code,
  Database,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Shield,
  Sun,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────
type Theme = "dark" | "light";
type Section =
  | "home"
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "contact";

// ─── Constants ───────────────────────────────────────────────────────────────
const NAV_LINKS: { id: Section; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const TYPING_PHRASES = [
  "I build intelligent systems",
  "I craft scalable web apps",
  "I solve problems with AI",
  "I turn data into insights",
];

const SKILLS = [
  { label: "Python", percent: 90, icon: Code, color: "#27E6FF" },
  { label: "Machine Learning", percent: 85, icon: Brain, color: "#A855F7" },
  { label: "Web Development", percent: 80, icon: Globe, color: "#27E6FF" },
  { label: "Data Structures", percent: 78, icon: Database, color: "#A855F7" },
  { label: "Cybersecurity", percent: 70, icon: Shield, color: "#27E6FF" },
];

const PROJECTS = [
  {
    emoji: "🤖",
    title: "Jarvis AI Assistant",
    description:
      "Voice-activated AI assistant powered by NLP and speech recognition. Supports natural language commands, smart home integration, and context-aware responses.",
    tags: ["Python", "OpenAI API", "SpeechRecognition", "NLP"],
    github: "#",
    live: "#",
  },
  {
    emoji: "📊",
    title: "Machine Learning Models",
    description:
      "A curated collection of supervised and unsupervised ML models for real-world datasets — classification, regression, and clustering with full evaluation pipelines.",
    tags: ["Scikit-learn", "TensorFlow", "Pandas", "Matplotlib"],
    github: "#",
    live: "#",
  },
  {
    emoji: "🌐",
    title: "Web Applications",
    description:
      "Full-stack web applications with modern architecture. REST APIs, real-time features, authentication, and responsive UIs built with industry-standard tooling.",
    tags: ["React", "Node.js", "MongoDB", "REST APIs"],
    github: "#",
    live: "#",
  },
];

// ─── Hooks ───────────────────────────────────────────────────────────────────
function useTypingEffect(phrases: string[], speed = 70, pause = 1800) {
  const [displayed, setDisplayed] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const phrase = phrases[phraseIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx < phrase.length) {
      timeout = setTimeout(() => {
        setDisplayed(phrase.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      }, speed);
    } else if (!deleting && charIdx === phrase.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => {
        setDisplayed(phrase.slice(0, charIdx - 1));
        setCharIdx((c) => c - 1);
      }, speed / 2);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setPhraseIdx((i) => (i + 1) % phrases.length);
    }

    return () => clearTimeout(timeout);
  }, [phrases, phraseIdx, charIdx, deleting, speed, pause]);

  return displayed;
}

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, visible };
}

// ─── Components ──────────────────────────────────────────────────────────────

function Particles() {
  const particles = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 8,
    duration: 6 + Math.random() * 8,
    size: 1 + Math.random() * 2,
    cyan: Math.random() > 0.5,
  }));

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            bottom: "-10px",
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.cyan
              ? "oklch(0.852 0.155 200)"
              : "oklch(0.605 0.23 310)",
            boxShadow: p.cyan
              ? "0 0 6px oklch(0.852 0.155 200)"
              : "0 0 6px oklch(0.605 0.23 310)",
            animation: `particle-drift ${p.duration}s ${p.delay}s ease-in infinite`,
          }}
        />
      ))}
    </div>
  );
}

function GradientOrbs() {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="absolute rounded-full"
        style={{
          width: "600px",
          height: "600px",
          top: "-200px",
          right: "-200px",
          background:
            "radial-gradient(circle, oklch(0.852 0.155 200 / 0.06) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: "500px",
          height: "500px",
          bottom: "-150px",
          left: "-150px",
          background:
            "radial-gradient(circle, oklch(0.605 0.23 310 / 0.07) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
    </div>
  );
}

interface NavProps {
  active: Section;
  theme: Theme;
  onToggleTheme: () => void;
  onNavigate: (id: Section) => void;
}

function Nav({ active, theme, onToggleTheme, onNavigate }: NavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (id: Section) => {
    onNavigate(id);
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-3xl px-4">
      <nav
        className="glass-nav rounded-full px-4 py-2.5 flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNav("home")}
          className="text-sm font-bold tracking-tight text-cyan whitespace-nowrap"
          data-ocid="nav.link"
          style={{ color: "oklch(var(--p-cyan))" }}
        >
          VKS<span style={{ color: "oklch(var(--p-text-mid))" }}>.dev</span>
        </button>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                onClick={() => handleNav(link.id)}
                data-ocid="nav.link"
                className="px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 relative"
                style={{
                  color:
                    active === link.id
                      ? "oklch(var(--p-cyan))"
                      : "oklch(var(--p-text-mid))",
                }}
              >
                {link.label}
                {active === link.id && (
                  <span
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-6 rounded-full"
                    style={{ background: "oklch(var(--p-cyan))" }}
                  />
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* Theme toggle + mobile menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
            style={{ color: "oklch(var(--p-text-mid))" }}
            aria-label="Toggle theme"
            data-ocid="nav.toggle"
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="md:hidden w-8 h-8 rounded-full flex items-center justify-center"
            style={{ color: "oklch(var(--p-text-mid))" }}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {menuOpen ? <X size={15} /> : <Menu size={15} />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="glass-nav mt-2 rounded-2xl px-4 py-3 flex flex-col gap-1 md:hidden">
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link.id}
              onClick={() => handleNav(link.id)}
              data-ocid="nav.link"
              className="text-left px-3 py-2 rounded-xl text-sm font-medium transition-colors duration-150"
              style={{
                color:
                  active === link.id
                    ? "oklch(var(--p-cyan))"
                    : "oklch(var(--p-text-mid))",
                background:
                  active === link.id
                    ? "oklch(var(--p-cyan) / 0.08)"
                    : "transparent",
              }}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

function HeroSection() {
  const typed = useTypingEffect(TYPING_PHRASES);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <GradientOrbs />
      <Particles />

      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.852 0.155 200 / 0.04) 1px, transparent 1px), linear-gradient(90deg, oklch(0.852 0.155 200 / 0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium mb-8 glass"
          style={{ color: "oklch(var(--p-cyan))" }}
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse-glow"
            style={{ background: "oklch(var(--p-cyan))" }}
          />
          Available for opportunities
        </div>

        {/* Name */}
        <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl tracking-tight mb-4 text-white">
          Vineet Kumar{" "}
          <span
            className="relative inline-block"
            style={{
              color: "oklch(var(--p-cyan))",
              textShadow: "0 0 30px oklch(0.852 0.155 200 / 0.5)",
            }}
          >
            Seth
          </span>
        </h1>

        {/* Title */}
        <p
          className="text-xl sm:text-2xl font-semibold mb-6"
          style={{ color: "oklch(var(--p-cyan-dim))" }}
        >
          AI/ML Developer{" "}
          <span style={{ color: "oklch(var(--p-text-muted))" }}>|</span> Web
          Developer
        </p>

        {/* Typing effect */}
        <div className="h-10 flex items-center justify-center mb-10">
          <p
            className="text-lg sm:text-xl font-medium"
            style={{ color: "oklch(var(--p-text-mid))" }}
          >
            {typed}
            <span
              className="animate-cursor inline-block w-0.5 h-5 ml-0.5 align-middle"
              style={{ background: "oklch(var(--p-cyan))" }}
            />
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            className="btn-cyan px-8 py-3 rounded-full text-sm font-semibold tracking-wide"
            data-ocid="hero.primary_button"
            onClick={() => scrollTo("projects")}
          >
            View Projects
          </button>
          <button
            type="button"
            className="btn-secondary px-8 py-3 rounded-full text-sm font-semibold tracking-wide"
            data-ocid="hero.secondary_button"
            onClick={() => scrollTo("contact")}
          >
            Hire Me
          </button>
        </div>

        {/* Scroll hint */}
        <div
          className="mt-16 flex flex-col items-center gap-2"
          aria-hidden="true"
        >
          <div
            className="w-px h-12 animate-pulse-glow"
            style={{
              background:
                "linear-gradient(to bottom, oklch(var(--p-cyan) / 0.6), transparent)",
            }}
          />
          <span
            className="text-xs"
            style={{ color: "oklch(var(--p-text-muted))" }}
          >
            scroll
          </span>
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="text-2xl sm:text-3xl font-bold mb-8 text-center relative"
      style={{ color: "oklch(var(--p-text-bright))" }}
    >
      {children}
      <span
        className="block mx-auto mt-3 h-0.5 w-16 rounded-full"
        style={{
          background:
            "linear-gradient(90deg, oklch(var(--p-cyan)), oklch(var(--p-purple)))",
        }}
      />
    </h2>
  );
}

function AboutSection() {
  const { ref, visible } = useReveal();
  const tags = [
    "Python",
    "TensorFlow",
    "PyTorch",
    "React",
    "Node.js",
    "SQL",
    "Git",
    "Linux",
    "REST APIs",
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div
        ref={ref}
        className={`reveal ${visible ? "visible" : ""} max-w-2xl mx-auto`}
      >
        <div className="glass rounded-3xl p-8 sm:p-10 card-hover">
          <SectionTitle>About Me</SectionTitle>
          <p
            className="text-base leading-relaxed mb-4"
            style={{ color: "oklch(var(--p-text-mid))" }}
          >
            I'm a Computer Science student specializing in{" "}
            <span style={{ color: "oklch(var(--p-cyan))" }}>
              Artificial Intelligence & Machine Learning
            </span>
            , with a strong passion for building intelligent, data-driven
            applications.
          </p>
          <p
            className="text-base leading-relaxed mb-6"
            style={{ color: "oklch(var(--p-text-mid))" }}
          >
            From designing NLP pipelines and training deep learning models to
            crafting responsive full-stack web applications, I thrive at the
            intersection of{" "}
            <span style={{ color: "oklch(var(--p-cyan))" }}>AI research</span>{" "}
            and{" "}
            <span style={{ color: "oklch(var(--p-cyan))" }}>
              modern software engineering
            </span>
            . I'm driven by curiosity and a desire to create technology that
            matters.
          </p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-xs font-medium"
                style={{
                  color: "oklch(var(--p-cyan))",
                  background: "oklch(var(--p-cyan) / 0.08)",
                  border: "1px solid oklch(var(--p-cyan) / 0.25)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface SkillCardProps {
  label: string;
  percent: number;
  Icon: React.ComponentType<{
    size?: number;
    className?: string;
    style?: React.CSSProperties;
  }>;
  color: string;
  visible: boolean;
  delay: number;
}

function SkillCard({
  label,
  percent,
  Icon,
  color,
  visible,
  delay,
}: SkillCardProps) {
  const isCyan = color === "#27E6FF";

  return (
    <div
      className={`reveal glass rounded-2xl p-5 card-hover ${visible ? "visible" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{
            background: isCyan
              ? "oklch(0.852 0.155 200 / 0.1)"
              : "oklch(0.605 0.23 310 / 0.1)",
            border: `1px solid ${isCyan ? "oklch(0.852 0.155 200 / 0.3)" : "oklch(0.605 0.23 310 / 0.3)"}`,
          }}
        >
          <Icon size={16} style={{ color }} />
        </div>
        <span
          className="text-sm font-semibold"
          style={{ color: "oklch(var(--p-text-bright))" }}
        >
          {label}
        </span>
        <span className="ml-auto text-xs font-mono font-bold" style={{ color }}>
          {percent}%
        </span>
      </div>
      {/* Progress bar */}
      <div
        className="h-1 rounded-full overflow-hidden"
        style={{ background: "oklch(var(--p-border) / 0.12)" }}
      >
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: visible ? `${percent}%` : "0%",
            background: isCyan
              ? "linear-gradient(90deg, oklch(0.852 0.155 200), oklch(0.72 0.12 200))"
              : "linear-gradient(90deg, oklch(0.605 0.23 310), oklch(0.7 0.19 310))",
            boxShadow: isCyan
              ? "0 0 8px oklch(0.852 0.155 200 / 0.6)"
              : "0 0 8px oklch(0.605 0.23 310 / 0.6)",
            transitionDelay: `${delay + 100}ms`,
          }}
        />
      </div>
    </div>
  );
}

function SkillsSection() {
  const { ref, visible } = useReveal();

  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div ref={ref} className={`reveal ${visible ? "visible" : ""}`}>
          <SectionTitle>Technical Skills</SectionTitle>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SKILLS.map((skill, i) => (
            <SkillCard
              key={skill.label}
              label={skill.label}
              percent={skill.percent}
              Icon={skill.icon}
              color={skill.color}
              visible={visible}
              delay={i * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface ProjectCardProps {
  emoji: string;
  title: string;
  description: string;
  tags: string[];
  github: string;
  live: string;
  visible: boolean;
  delay: number;
}

function ProjectCard({
  emoji,
  title,
  description,
  tags,
  github,
  live,
  visible,
  delay,
}: ProjectCardProps) {
  return (
    <div
      className={`reveal glass rounded-3xl p-6 sm:p-7 card-hover flex flex-col ${visible ? "visible" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-4xl mb-4">{emoji}</div>
      <h3
        className="text-lg font-bold mb-2"
        style={{ color: "oklch(var(--p-text-bright))" }}
      >
        {title}
      </h3>
      <p
        className="text-sm leading-relaxed mb-5 flex-1"
        style={{ color: "oklch(var(--p-text-mid))" }}
      >
        {description}
      </p>
      <div className="flex flex-wrap gap-1.5 mb-5">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-0.5 rounded-full text-xs"
            style={{
              color: "oklch(var(--p-text-mid))",
              background: "oklch(var(--p-border) / 0.08)",
              border: "1px solid oklch(var(--p-border) / 0.14)",
            }}
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <a
          href={github}
          className="flex items-center gap-1.5 text-xs font-medium transition-colors duration-200 hover:opacity-80"
          style={{ color: "oklch(var(--p-cyan))" }}
          data-ocid="projects.link"
        >
          <Github size={14} /> GitHub
        </a>
        <a
          href={live}
          className="flex items-center gap-1.5 text-xs font-medium transition-colors duration-200 hover:opacity-80"
          style={{ color: "oklch(var(--p-text-mid))" }}
          data-ocid="projects.link"
        >
          <ExternalLink size={14} /> Live Demo
        </a>
      </div>
    </div>
  );
}

function ProjectsSection() {
  const { ref, visible } = useReveal();

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div ref={ref} className={`reveal ${visible ? "visible" : ""}`}>
          <SectionTitle>Featured Projects</SectionTitle>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PROJECTS.map((p, i) => (
            <ProjectCard
              key={p.title}
              {...p}
              visible={visible}
              delay={i * 120}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  const { ref, visible } = useReveal();

  const allItems = [
    {
      type: "experience" as const,
      title: "AI/ML Intern",
      org: "TechNova AI Solutions",
      period: "Jun 2024 – Sep 2024",
      desc: "Developed NLP models for text classification and sentiment analysis. Built scalable data pipelines for preprocessing large datasets. Collaborated with senior engineers on production ML systems.",
      tags: ["NLP", "Python", "Scikit-learn", "Data Pipelines"],
    },
    {
      type: "education" as const,
      title: "B.Tech in Computer Science (AI/ML)",
      org: "XYZ Institute of Technology",
      period: "2022 – 2026",
      desc: "Specialization in Artificial Intelligence and Machine Learning. Current GPA: 8.5/10. Relevant coursework: ML, Deep Learning, Data Structures, Algorithms, Web Technologies, Cybersecurity.",
      tags: ["AI/ML", "Computer Science", "GPA 8.5/10"],
    },
  ];

  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div ref={ref} className={`reveal ${visible ? "visible" : ""}`}>
          <SectionTitle>Experience & Education</SectionTitle>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-5 top-0 bottom-0 w-px"
            style={{
              background:
                "linear-gradient(to bottom, oklch(0.852 0.155 200 / 0.6), oklch(0.605 0.23 310 / 0.6), transparent)",
            }}
          />

          <div className="space-y-6 pl-14">
            {allItems.map((item, i) => (
              <div
                key={item.title}
                className={`reveal glass rounded-2xl p-6 card-hover relative ${visible ? "visible" : ""}`}
                style={{ transitionDelay: `${i * 150}ms` }}
                data-ocid={`experience.item.${i + 1}`}
              >
                {/* Node */}
                <div
                  className="absolute w-4 h-4 rounded-full border-2 flex items-center justify-center"
                  style={{
                    left: "-2.375rem",
                    top: "1.5rem",
                    background: "oklch(0.083 0.018 255)",
                    borderColor:
                      item.type === "experience"
                        ? "oklch(0.852 0.155 200)"
                        : "oklch(0.605 0.23 310)",
                    boxShadow:
                      item.type === "experience"
                        ? "0 0 12px oklch(0.852 0.155 200 / 0.7)"
                        : "0 0 12px oklch(0.605 0.23 310 / 0.7)",
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{
                      background:
                        item.type === "experience"
                          ? "oklch(0.852 0.155 200)"
                          : "oklch(0.605 0.23 310)",
                    }}
                  />
                </div>

                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div>
                    <h3
                      className="font-bold text-base"
                      style={{ color: "oklch(var(--p-text-bright))" }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="text-sm font-medium mt-0.5"
                      style={{ color: "oklch(var(--p-cyan))" }}
                    >
                      {item.org}
                    </p>
                  </div>
                  <span
                    className="text-xs px-3 py-1 rounded-full font-medium shrink-0"
                    style={{
                      color: "oklch(var(--p-text-muted))",
                      background: "oklch(var(--p-border) / 0.08)",
                      border: "1px solid oklch(var(--p-border) / 0.12)",
                    }}
                  >
                    {item.period}
                  </span>
                </div>
                <p
                  className="text-sm leading-relaxed mb-3"
                  style={{ color: "oklch(var(--p-text-mid))" }}
                >
                  {item.desc}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full text-xs"
                      style={{
                        color:
                          item.type === "experience"
                            ? "oklch(0.852 0.155 200)"
                            : "oklch(0.605 0.23 310)",
                        background:
                          item.type === "experience"
                            ? "oklch(0.852 0.155 200 / 0.08)"
                            : "oklch(0.605 0.23 310 / 0.08)",
                        border: `1px solid ${
                          item.type === "experience"
                            ? "oklch(0.852 0.155 200 / 0.25)"
                            : "oklch(0.605 0.23 310 / 0.25)"
                        }`,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const { ref, visible } = useReveal();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const inputStyle = {
    background: "oklch(var(--p-bg-panel) / 0.4)",
    border: "1px solid oklch(var(--p-cyan) / 0.2)",
    color: "oklch(var(--p-text-bright))",
    borderRadius: "0.75rem",
    padding: "0.75rem 1rem",
    width: "100%",
    fontSize: "0.875rem",
    outline: "none",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
  };

  const handleFocus = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    e.target.style.borderColor = "oklch(0.852 0.155 200 / 0.6)";
    e.target.style.boxShadow = "0 0 0 2px oklch(0.852 0.155 200 / 0.12)";
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    e.target.style.borderColor = "oklch(0.852 0.155 200 / 0.2)";
    e.target.style.boxShadow = "none";
  };

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div ref={ref} className={`reveal ${visible ? "visible" : ""}`}>
          <SectionTitle>Get In Touch</SectionTitle>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Contact info */}
          <div
            className={`reveal glass rounded-3xl p-8 card-hover ${visible ? "visible" : ""}`}
          >
            <h3
              className="font-bold text-lg mb-6"
              style={{ color: "oklch(var(--p-text-bright))" }}
            >
              Let's build something{" "}
              <span style={{ color: "oklch(var(--p-cyan))" }}>amazing</span>{" "}
              together
            </h3>
            <div className="space-y-5">
              {[
                { Icon: Mail, label: "Email", value: "vineet@example.com" },
                { Icon: Phone, label: "Phone", value: "+91 98765 43210" },
                { Icon: MapPin, label: "Location", value: "India" },
              ].map(({ Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: "oklch(0.852 0.155 200 / 0.08)",
                      border: "1px solid oklch(0.852 0.155 200 / 0.25)",
                    }}
                  >
                    <Icon size={16} style={{ color: "oklch(var(--p-cyan))" }} />
                  </div>
                  <div>
                    <p
                      className="text-xs font-medium mb-0.5"
                      style={{ color: "oklch(var(--p-text-muted))" }}
                    >
                      {label}
                    </p>
                    <p
                      className="text-sm font-medium"
                      style={{ color: "oklch(var(--p-text-mid))" }}
                    >
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div
            className={`reveal glass rounded-3xl p-8 card-hover ${visible ? "visible" : ""}`}
            style={{ transitionDelay: "150ms" }}
          >
            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-4"
              data-ocid="contact.modal"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium mb-1.5"
                  style={{ color: "oklch(var(--p-text-muted))" }}
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  style={inputStyle}
                  data-ocid="contact.input"
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium mb-1.5"
                  style={{ color: "oklch(var(--p-text-muted))" }}
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  style={inputStyle}
                  data-ocid="contact.input"
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium mb-1.5"
                  style={{ color: "oklch(var(--p-text-muted))" }}
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  placeholder="Tell me about your project..."
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value }))
                  }
                  style={{ ...inputStyle, resize: "none" }}
                  data-ocid="contact.textarea"
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
              </div>
              <button
                type="submit"
                className="btn-cyan w-full py-3 rounded-xl text-sm font-semibold tracking-wide"
                data-ocid="contact.submit_button"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      className="relative py-12 px-4 mt-8 border-t"
      style={{ borderColor: "oklch(var(--p-border) / 0.1)" }}
    >
      <GradientOrbs />
      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Brand */}
          <div className="glass rounded-3xl p-8">
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: "oklch(var(--p-text-bright))" }}
            >
              Vineet Kumar{" "}
              <span style={{ color: "oklch(var(--p-cyan))" }}>Seth</span>
            </h2>
            <p
              className="text-sm mb-6"
              style={{ color: "oklch(var(--p-text-muted))" }}
            >
              Building the future, one model at a time.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Github, href: "#", label: "GitHub" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                {
                  icon: Mail,
                  href: "mailto:vineet@example.com",
                  label: "Email",
                },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  data-ocid="footer.link"
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    background: "oklch(var(--p-cyan) / 0.08)",
                    border: "1px solid oklch(var(--p-cyan) / 0.2)",
                    color: "oklch(var(--p-cyan))",
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="glass rounded-3xl p-8">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3
                  className="text-xs font-semibold uppercase tracking-widest mb-4"
                  style={{ color: "oklch(var(--p-text-muted))" }}
                >
                  Navigate
                </h3>
                <ul className="space-y-2">
                  {NAV_LINKS.map((link) => (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        data-ocid="footer.link"
                        className="text-sm transition-colors duration-150 hover:opacity-80"
                        style={{ color: "oklch(var(--p-text-mid))" }}
                        onClick={(e) => {
                          e.preventDefault();
                          document
                            .getElementById(link.id)
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3
                  className="text-xs font-semibold uppercase tracking-widest mb-4"
                  style={{ color: "oklch(var(--p-text-muted))" }}
                >
                  Contact
                </h3>
                <ul className="space-y-2">
                  {[
                    {
                      label: "vineet@example.com",
                      href: "mailto:vineet@example.com",
                    },
                    { label: "+91 98765 43210", href: "tel:+919876543210" },
                    { label: "India", href: "#" },
                  ].map(({ label, href }) => (
                    <li key={label}>
                      <a
                        href={href}
                        className="text-sm transition-colors duration-150 hover:opacity-80"
                        style={{ color: "oklch(var(--p-text-mid))" }}
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div
          className="text-center text-xs"
          style={{ color: "oklch(var(--p-text-muted))" }}
        >
          © {year}. Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80 transition-opacity"
            style={{ color: "oklch(var(--p-cyan))" }}
          >
            caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [activeSection, setActiveSection] = useState<Section>("home");

  // Apply theme to <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(theme);
  }, [theme]);

  // Track active section on scroll
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean,
    ) as HTMLElement[];

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as Section);
          }
        }
      },
      { threshold: 0.3 },
    );

    for (const s of sections) {
      obs.observe(s);
    }
    return () => obs.disconnect();
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }, []);

  const handleNavigate = useCallback((id: Section) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div
      className="min-h-screen relative"
      style={{
        background:
          theme === "dark"
            ? "linear-gradient(135deg, oklch(0.083 0.018 255) 0%, oklch(0.095 0.02 260) 100%)"
            : "linear-gradient(135deg, oklch(0.95 0.008 240) 0%, oklch(0.98 0.005 245) 100%)",
      }}
    >
      <Nav
        active={activeSection}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigate={handleNavigate}
      />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
