import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Menu,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  capabilities,
  experienceStats,
  profile,
  projects,
  type PortfolioProject,
} from "./data/portfolioData";

const ease = [0.22, 1, 0.36, 1] as const;

function getAssetPath(path: string) {
  const baseUrl = (import.meta as ImportMeta & { env: { BASE_URL: string } }).env.BASE_URL;
  return `${baseUrl}${path}`;
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 32 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span>{index}</span>
      <span>{children}</span>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const links = [
    ["作品", "#work"],
    ["能力", "#capabilities"],
    ["关于", "#about"],
    ["联系", "#contact"],
  ];

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <a className="brand-mark" href="#top" aria-label="返回首页">
          LI<span>®</span>
        </a>

        <nav className="desktop-nav" aria-label="主导航">
          {links.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>

        <a className="header-contact" href={`mailto:${profile.email}`}>
          联系我
          <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label="打开导航"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
          title="打开导航"
        >
          <Menu size={22} aria-hidden="true" />
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mobile-menu-top">
              <span>LI / PORTFOLIO</span>
              <button
                type="button"
                aria-label="关闭导航"
                onClick={() => setMenuOpen(false)}
                title="关闭导航"
              >
                <X size={24} aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="移动端导航">
              {links.map(([label, href], index) => (
                <motion.a
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + index * 0.06, ease }}
                >
                  <span>0{index + 1}</span>
                  {label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function HeroArtwork() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const rawY = useTransform(scrollYProgress, [0, 0.18], [0, 90]);
  const y = useSpring(rawY, { stiffness: 100, damping: 24 });

  return (
    <motion.div className="hero-art" style={reduceMotion ? undefined : { y }} aria-hidden="true">
      <motion.img
        className="hero-art-back"
        src={getAssetPath(projects[2].image)}
        alt=""
        initial={reduceMotion ? false : { opacity: 0, x: 70, rotate: 2 }}
        animate={reduceMotion ? undefined : { opacity: 1, x: 0, rotate: -4 }}
        transition={{ duration: 1, delay: 0.45, ease }}
      />
      <motion.img
        className="hero-art-front"
        src={getAssetPath(projects[0].image)}
        alt=""
        initial={reduceMotion ? false : { opacity: 0, y: 70, rotate: -3 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0, rotate: 3 }}
        transition={{ duration: 1, delay: 0.3, ease }}
      />
      <motion.div
        className="hero-orbit"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 22, ease: "linear", repeat: Infinity }}
      >
        <span>DESIGN · SYSTEM · EXPERIENCE ·</span>
      </motion.div>
    </motion.div>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="top" className="hero-section">
      <div className="hero-kicker">
        <span>PORTFOLIO / 2026</span>
        <span>{profile.location}</span>
      </div>

      <motion.h1
        initial={reduceMotion ? false : { opacity: 0, y: 54 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.12, ease }}
      >
        <span>{profile.name}</span>
        <small>{profile.title}</small>
      </motion.h1>

      <HeroArtwork />

      <motion.div
        className="hero-copy"
        initial={reduceMotion ? false : { opacity: 0, y: 28 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.55, ease }}
      >
        <p>{profile.statement}</p>
        <a href="#work">
          查看代表作品
          <ArrowDown size={18} aria-hidden="true" />
        </a>
      </motion.div>

      <div className="hero-index">01 / 05</div>
    </section>
  );
}

function ProofStrip() {
  return (
    <section className="proof-strip" aria-label="经验概览">
      {experienceStats.map((stat) => (
        <div key={stat.label}>
          <strong>{stat.value}</strong>
          <span>{stat.label}</span>
        </div>
      ))}
    </section>
  );
}

function ProjectShowcase({
  project,
  onOpen,
}: {
  project: PortfolioProject;
  onOpen: (project: PortfolioProject) => void;
}) {
  const figureRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: figureRef,
    offset: ["start end", "end start"],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], [-24, 24]);
  const imageY = useSpring(rawY, { stiffness: 90, damping: 24 });

  return (
    <article className={`project-showcase accent-${project.accent}`}>
      <div className="project-meta">
        <span>{project.index}</span>
        <span>{project.sector}</span>
        <span>{project.year}</span>
      </div>

      <Reveal className="project-title-wrap">
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
      </Reveal>

      <motion.figure ref={figureRef} className="project-figure" whileHover={reduceMotion ? undefined : { y: -6 }}>
        <motion.img
          src={getAssetPath(project.image)}
          alt={`${project.title}项目界面预览`}
          style={reduceMotion ? undefined : { y: imageY }}
          loading="lazy"
        />
        <figcaption>
          <span>{project.role}</span>
          <button type="button" onClick={() => onOpen(project)}>
            查看案例
            <ArrowUpRight size={19} aria-hidden="true" />
          </button>
        </figcaption>
      </motion.figure>

      <div className="project-tags" aria-label="项目关键词">
        {project.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </article>
  );
}

function WorkSection({ onOpen }: { onOpen: (project: PortfolioProject) => void }) {
  return (
    <section id="work" className="work-section">
      <div className="section-heading">
        <SectionLabel index="02">SELECTED WORK</SectionLabel>
        <Reveal>
          <h2>代表作品</h2>
        </Reveal>
        <p>从业务理解、体验策略到视觉落地，选择三个能说明工作方法的项目。</p>
      </div>

      {projects.map((project) => (
        <ProjectShowcase key={project.id} project={project} onOpen={onOpen} />
      ))}
    </section>
  );
}

function CapabilitiesSection() {
  return (
    <section id="capabilities" className="capabilities-section">
      <SectionLabel index="03">CAPABILITIES</SectionLabel>
      <Reveal className="capabilities-intro">
        <h2>不只把页面做好看，<br />也把复杂协作变清楚。</h2>
        <p>{profile.summary}</p>
      </Reveal>

      <div className="capability-list">
        {capabilities.map((item, index) => (
          <Reveal key={item.index} className="capability-row" delay={index * 0.06}>
            <span className="capability-index">{item.index}</span>
            <div>
              <h3>{item.title}</h3>
              <span>{item.english}</span>
            </div>
            <p>{item.description}</p>
            <ArrowRight size={24} strokeWidth={1.5} aria-hidden="true" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="about-section">
      <SectionLabel index="04">ABOUT / EXPERIENCE</SectionLabel>

      <div className="about-grid">
        <Reveal className="about-statement">
          <span>DESIGN IS HOW COMPLEXITY BECOMES CLEAR.</span>
          <h2>{profile.statement}</h2>
        </Reveal>

        <Reveal className="about-copy" delay={0.08}>
          <p>{profile.summary}</p>
          <p>
            我擅长进入信息密度高、协作链路长的项目，先把问题和优先级说清楚，再建立可以持续演进的界面系统。
          </p>
          <a href={`mailto:${profile.email}`}>
            讨论一个项目
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </Reveal>
      </div>

      <div className="experience-band">
        <div>
          <span>NOW</span>
          <strong>UI DESIGN LEAD</strong>
          <p>设计管理 / 复杂业务 / 跨端体验</p>
        </div>
        <div>
          <span>09Y</span>
          <strong>PRODUCT & UI DESIGN</strong>
          <p>教育 / 气象 / 数据可视化</p>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <footer id="contact" className="contact-section">
      <SectionLabel index="05">CONTACT</SectionLabel>

      <Reveal className="contact-content">
        <p>{profile.availability}</p>
        <h2>一起做点<br />有意思的。</h2>
        <div className="contact-actions">
          <a href={`mailto:${profile.email}`}>
            <Mail size={20} aria-hidden="true" />
            发邮件给我
          </a>
          <button type="button" onClick={copyEmail}>
            {copied ? <Check size={20} aria-hidden="true" /> : <Copy size={20} aria-hidden="true" />}
            {copied ? "已复制" : "复制邮箱"}
          </button>
        </div>
      </Reveal>

      <div className="footer-meta">
        <span>{profile.email}</span>
        <span>{profile.location}</span>
        <span>© 2026 LI</span>
      </div>
    </footer>
  );
}

function ProjectDialog({
  project,
  onClose,
}: {
  project: PortfolioProject | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-dialog-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.article
            className="project-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.55, ease }}
          >
            <div className="dialog-topbar">
              <span>{project.index} / {project.sector}</span>
              <button type="button" onClick={onClose} aria-label="关闭案例" title="关闭案例">
                <X size={24} aria-hidden="true" />
              </button>
            </div>

            <div className="dialog-hero">
              <div>
                <span>{project.year} · {project.role}</span>
                <h2 id="project-dialog-title">{project.title}</h2>
                <p>{project.summary}</p>
              </div>
              <img src={getAssetPath(project.image)} alt={`${project.title}项目全景`} />
            </div>

            <div className="dialog-details">
              <section>
                <span>CHALLENGE</span>
                <h3>项目挑战</h3>
                <p>{project.challenge}</p>
              </section>
              <section>
                <span>APPROACH</span>
                <h3>设计方法</h3>
                <ol>
                  {project.approach.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </section>
              <section>
                <span>OUTCOME</span>
                <h3>交付结果</h3>
                <p>{project.outcome}</p>
              </section>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function App() {
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  return (
    <div className="site-shell">
      <Header />
      <main>
        <Hero />
        <ProofStrip />
        <WorkSection onOpen={setActiveProject} />
        <CapabilitiesSection />
        <AboutSection />
      </main>
      <ContactSection />
      <ProjectDialog project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
}

export default App;
