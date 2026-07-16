import {
  AnimatePresence,
  motion,
  type MotionValue,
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
  Layers3,
  Mail,
  Radar,
  Wind,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import WeatherGlobe, { type WeatherProbe } from "./components/WeatherGlobe";
import {
  capabilities,
  experienceStats,
  profile,
  projects,
  type PortfolioProject,
} from "./data/portfolioData";

const ease = [0.22, 1, 0.36, 1] as const;

const workTiles = [
  { src: "works/weather/windy-gis.png", label: "SMART WEATHER GIS", meta: "WIND / FORECAST" },
  { src: "works/weather/aviation-radar.png", label: "AVIATION RADAR", meta: "FLIGHT / COMMAND" },
  { src: "works/weather/energy-service.png", label: "ENERGY WEATHER", meta: "SOLAR / ASSESSMENT" },
  { src: "works/weather/radar-command.png", label: "FUSION DISPLAY", meta: "RADAR / ALERT" },
  { src: "works/weather/solar-atlas.png", label: "RESOURCE ATLAS", meta: "ENERGY / MAP" },
  { src: "works/weather/windy-mobile.png", label: "MOBILE FORECAST", meta: "MOBILE / DATA" },
];

function getAssetPath(path: string) {
  const baseUrl = (import.meta as ImportMeta & { env: { BASE_URL: string } }).env.BASE_URL;
  return `${baseUrl}${path}`;
}

function SectionEyebrow({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className="section-eyebrow">
      <span>{index}</span>
      <span>{children}</span>
    </div>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();
  const [probe, setProbe] = useState<WeatherProbe>({
    active: false,
    latitude: "31.21°N",
    longitude: "121.46°E",
    rainfall: "MOVE TO SCAN",
    reflectivity: "-- dBZ",
  });

  return (
    <section id="top" className="hero-section">
      <nav className="hero-nav" aria-label="主导航">
        <a href="#about">ABOUT</a>
        <a href="#capabilities">EXPERTISE</a>
        <a href="#projects">PROJECTS</a>
        <a href="#contact">CONTACT</a>
      </nav>

      <motion.h1
        initial={reduceMotion ? false : { opacity: 0, y: 54 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 1, ease }}
      >
        HI, I&apos;M LI
      </motion.h1>

      <motion.div
        className="hero-globe-zone"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.86, y: 70 }}
        animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.25, delay: 0.28, ease }}
      >
        <WeatherGlobe reducedMotion={Boolean(reduceMotion)} onProbeChange={setProbe} />
        <div className={`weather-probe ${probe.active ? "is-active" : ""}`}>
          <div className="probe-heading">
            <Radar size={16} aria-hidden="true" />
            <span>RADAR COMPOSITE</span>
            <b>{probe.active ? "SCANNING" : "STANDBY"}</b>
          </div>
          <div className="probe-coordinates">
            <span>{probe.latitude}</span>
            <span>{probe.longitude}</span>
            <strong>{probe.rainfall}</strong>
            <span>{probe.reflectivity}</span>
          </div>
          <div className="probe-legend" aria-label="降水强度图例">
            <i />
            <div><span>0</span><span>20</span><span>40</span><span>60+</span></div>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="hero-intro"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.55, ease }}
      >
        <p>UI DESIGN LEAD<br />WEATHER DATA<br />COMPLEX SYSTEMS</p>
        <a href="#work">
          VIEW THE SIGNAL
          <ArrowDown size={16} aria-hidden="true" />
        </a>
      </motion.div>

      <motion.a
        className="hero-contact"
        href={`mailto:${profile.email}`}
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7, ease }}
        whileHover={reduceMotion ? undefined : { scale: 1.05, x: -6 }}
      >
        CONTACT ME
        <ArrowUpRight size={16} aria-hidden="true" />
      </motion.a>

      <div className="hero-status">
        <span>PORTFOLIO / 2026</span>
        <span>INTERACTIVE DATA OBJECT</span>
      </div>
    </section>
  );
}

function MarqueeRow({
  progress,
  direction,
  tiles,
}: {
  progress: MotionValue<number>;
  direction: "left" | "right";
  tiles: typeof workTiles;
}) {
  const rawX = useTransform(
    progress,
    [0, 1],
    direction === "left" ? [260, -1640] : [-1640, 260],
  );
  const x = useSpring(rawX, { stiffness: 90, damping: 24, mass: 0.32 });
  const repeated = [...tiles, ...tiles, ...tiles];

  return (
    <motion.div className="marquee-track" style={{ x }}>
      {repeated.map((tile, index) => (
        <motion.figure
          className="work-tile"
          key={`${tile.src}-${index}`}
          whileHover={{ y: -14, scale: 1.025 }}
          transition={{ duration: 0.35, ease }}
        >
          <img src={getAssetPath(tile.src)} alt={tile.label} loading="lazy" />
          <figcaption>
            <span>{tile.label}</span>
            <span>{tile.meta}</span>
          </figcaption>
        </motion.figure>
      ))}
    </motion.div>
  );
}

function WorkWall() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  return (
    <section id="work" ref={sectionRef} className="work-wall">
      <div className="work-wall-heading">
        <SectionEyebrow index="02">SELECTED OUTPUTS</SectionEyebrow>
        <p>SCROLL TO NAVIGATE / HOVER TO INSPECT</p>
      </div>
      <div className="marquee-rows">
        <MarqueeRow progress={scrollYProgress} direction="left" tiles={workTiles.slice(0, 5)} />
        <MarqueeRow progress={scrollYProgress} direction="right" tiles={[...workTiles].reverse().slice(0, 5)} />
      </div>
    </section>
  );
}

function AnimatedCharacter({
  character,
  index,
  total,
  progress,
}: {
  character: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const opacity = useTransform(progress, [start, Math.min(start + 0.16, 1)], [0.12, 1]);
  const displayCharacter = character === " " ? "\u00A0" : character;

  return (
    <span className="animated-character">
      <span>{displayCharacter}</span>
      <motion.span style={{ opacity }}>{displayCharacter}</motion.span>
    </span>
  );
}

function ScrollText({ text }: { text: string }) {
  const textRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ["start 0.82", "end 0.25"],
  });
  const characters = Array.from(text);

  return (
    <p ref={textRef} className="scroll-text">
      {characters.map((character, index) => (
        <AnimatedCharacter
          key={`${character}-${index}`}
          character={character}
          index={index}
          total={characters.length}
          progress={scrollYProgress}
        />
      ))}
    </p>
  );
}

function About() {
  return (
    <section id="about" className="about-section">
      <SectionEyebrow index="03">ABOUT / APPROACH</SectionEyebrow>
      <div className="about-title" aria-hidden="true">
        <span>SIGNAL</span>
        <span>FROM NOISE</span>
      </div>
      <ScrollText text="我用设计把雷达、地图、航迹、预警和业务流程重新组织成可读的信号。九年 UI 设计与团队管理经验，让复杂系统不只看起来专业，更能被快速理解和稳定交付。" />
      <div className="about-stats">
        {experienceStats.map((stat) => (
          <div key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

const capabilityIcons = [Radar, Layers3, Wind];

function Capabilities() {
  return (
    <section id="capabilities" className="capabilities-section">
      <SectionEyebrow index="04">CORE EXPERTISE</SectionEyebrow>
      <h2>CAPABILITIES</h2>
      <div className="capability-list">
        {capabilities.map((capability, index) => {
          const Icon = capabilityIcons[index];
          return (
            <motion.article
              key={capability.index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ delay: index * 0.08, duration: 0.7, ease }}
            >
              <span className="capability-number">{capability.index}</span>
              <Icon size={30} strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p>{capability.english}</p>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: PortfolioProject;
  index: number;
  onOpen: (project: PortfolioProject) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.7, 1], [0.94, 1, 0.965]);

  return (
    <div ref={ref} className="project-card-space">
      <motion.article className={`project-card accent-${project.accent}`} style={{ scale, top: 92 + index * 18 }}>
        <div className="project-copy">
          <div className="project-meta">
            <span>{project.index}</span>
            <span>{project.sector}</span>
            <span>{project.year}</span>
          </div>
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          <div className="project-tags">
            {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          <button type="button" onClick={() => onOpen(project)}>
            OPEN CASE
            <ArrowUpRight size={18} aria-hidden="true" />
          </button>
        </div>
        <button className="project-image" type="button" onClick={() => onOpen(project)} aria-label={`查看${project.title}`}>
          <img src={getAssetPath(project.image)} alt={project.title} />
          <span><ArrowUpRight size={21} aria-hidden="true" /></span>
        </button>
      </motion.article>
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: PortfolioProject; onClose: () => void }) {
  return (
    <motion.div
      className="project-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.article
        className="project-modal"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ duration: 0.62, ease }}
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="关闭项目详情" title="关闭">
          <X size={22} aria-hidden="true" />
        </button>
        <img src={getAssetPath(project.image)} alt={project.title} />
        <div className="modal-content">
          <div className="modal-label">{project.sector} / {project.year}</div>
          <h3>{project.title}</h3>
          <p className="modal-lead">{project.challenge}</p>
          <div className="modal-grid">
            <div>
              <span>APPROACH</span>
              {project.approach.map((item) => <p key={item}>{item}</p>)}
            </div>
            <div>
              <span>OUTCOME</span>
              <p>{project.outcome}</p>
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

function Projects() {
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  useEffect(() => {
    if (!activeProject) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveProject(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeProject]);

  return (
    <section id="projects" className="projects-section">
      <SectionEyebrow index="05">FEATURED PROJECTS</SectionEyebrow>
      <div className="projects-heading">
        <h2>PROJECTS</h2>
        <p>METEOROLOGY / GIS / COMPLEX BUSINESS</p>
      </div>
      <div className="project-stack">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} onOpen={setActiveProject} />
        ))}
      </div>

      <AnimatePresence>
        {activeProject && <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />}
      </AnimatePresence>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <footer id="contact" className="contact-section">
      <SectionEyebrow index="06">START A CONVERSATION</SectionEyebrow>
      <div className="contact-main">
        <h2>LET&apos;S MAKE<br />THE SIGNAL<br />VISIBLE.</h2>
        <div className="contact-actions">
          <p>复杂产品、气象 GIS、可视化大屏与设计团队协作。</p>
          <a href={`mailto:${profile.email}`}>
            <Mail size={19} aria-hidden="true" />
            {profile.email}
            <ArrowRight size={19} aria-hidden="true" />
          </a>
          <button type="button" onClick={copyEmail}>
            {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
            {copied ? "COPIED" : "COPY EMAIL"}
          </button>
        </div>
      </div>
      <div className="contact-foot">
        <span>LI / UI DESIGN LEAD</span>
        <a href="#top">BACK TO TOP <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <main className="site-shell">
      <Hero />
      <WorkWall />
      <About />
      <Capabilities />
      <Projects />
      <Contact />
    </main>
  );
}
