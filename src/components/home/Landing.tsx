import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Check, Copy, Heart } from "lucide-react";

import { EASE, Reveal, RevealLines } from "@/components/home/motion";
import { PALETTE, PAPER, readableText } from "@/lib/palette";
import { CaseStudyReader } from "@/components/modals/CaseStudyReader";
import { LullaDreamCaseStudy } from "@/components/case-studies/LullaDreamCaseStudy";
import { SpeakEasyCaseStudy } from "@/components/case-studies/SpeakEasyCaseStudy";
import { BookSnapCaseStudy } from "@/components/case-studies/BookSnapCaseStudy";
import { KimeeCaseStudy } from "@/components/case-studies/KimeeCaseStudy";
import { GetWellSoonCaseStudy } from "@/components/case-studies/GetWellSoonCaseStudy";
import { MinuteXCaseStudy } from "@/components/case-studies/MinuteXCaseStudy";

import photo from "@/assets/katherine-about.jpg";
import mascot from "@/assets/mascot.webp";
import squiggle from "@/assets/squiggle.png";
import figmaTool from "@/assets/toolset/figma.png";
import illustratorTool from "@/assets/toolset/ai.png";
import photoshopTool from "@/assets/toolset/ps.png";
import jiraTool from "@/assets/toolset/jira.png";
import notionTool from "@/assets/toolset/notion.png";
import mazeTool from "@/assets/toolset/maze.png";
import hotjarTool from "@/assets/toolset/hotjar.png";
import chatgptTool from "@/assets/toolset/openai.png";
import claudeTool from "@/assets/toolset/claude.png";
import gdocsTool from "@/assets/toolset/docs.png";
import gsheetsTool from "@/assets/toolset/sheets.png";
import gslidesTool from "@/assets/toolset/slides.png";
import lulladreamHero from "@/assets/lulladream-hero.png";
import speakeasyHero from "@/assets/speakeasy-hero.png";
import booksnapHero from "@/assets/booksnap-hero.png";
import kimeeHero from "@/assets/kimee-hero.png";
import gwsHero from "@/assets/gws-hero.png";
import minutexThumb from "@/assets/minutex-thumbnail.png";

const EMAIL = "katherinenatalia2@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/katherinenatalia/";
const MEDIUM = "https://medium.com/@katherinenatalia2";
const WHATSAPP = "https://wa.me/6282299114148";

type Project = {
  id: string;
  index: string;
  title: string;
  blurb: string;
  year: string;
  disciplines: string[];
  image?: string;
  tint: string;
  accent: string;
  component: () => React.ReactNode;
};

const PROJECTS: Project[] = [
  {
    id: "lulladream",
    index: "01",
    title: "LullaDream",
    blurb: "An AI sleep companion that turns a tired parent's voice prompt into a soothing, personalized bedtime story.",
    year: "2025",
    disciplines: ["Product Design", "AI", "0→1"],
    image: lulladreamHero,
    tint: PALETTE.green,
    accent: PALETTE.green,
    component: () => <LullaDreamCaseStudy />,
  },
  {
    id: "speakeasy",
    index: "02",
    title: "SpeakEasy",
    blurb: "A language-learning app with a real-time AI coach that corrects you as naturally as a patient friend would.",
    year: "2025",
    disciplines: ["UX Design", "Conversational AI"],
    image: speakeasyHero,
    tint: PALETTE.pink,
    accent: PALETTE.pink,
    component: () => <SpeakEasyCaseStudy />,
  },
  {
    id: "booksnap",
    index: "03",
    title: "BookSnap",
    blurb: "Snap a book cover, get a bite-sized AI summary — built for readers who never have a free hour.",
    year: "2025",
    disciplines: ["Product Design", "AI"],
    image: booksnapHero,
    tint: PALETTE.orange,
    accent: PALETTE.orange,
    component: () => <BookSnapCaseStudy />,
  },
  {
    id: "kimee",
    index: "04",
    title: "Kimee",
    blurb: "An interactive EdTech platform that keeps kids curious — designed around how children actually learn.",
    year: "2026",
    disciplines: ["UX Design", "EdTech"],
    image: kimeeHero,
    tint: PALETTE.blue,
    accent: PALETTE.blue,
    component: () => <KimeeCaseStudy />,
  },
  {
    id: "getwellsoon",
    index: "05",
    title: "GetWellSoon",
    blurb: "A HealthTech service localized for rural Laos — research-led design under real-world constraints.",
    year: "2025",
    disciplines: ["PM", "UX", "Research"],
    image: gwsHero,
    tint: PALETTE.yellow,
    accent: PALETTE.yellow,
    component: () => <GetWellSoonCaseStudy />,
  },
  {
    id: "minutex",
    index: "06",
    title: "MinuteX",
    blurb: "An AI meeting notetaker, live in Phase 1. I run usability testing with our internal users and turn their pain points into a prioritized Phase 2 improvement plan.",
    year: "2026",
    disciplines: ["Usability Research", "Product Management", "AI"],
    image: minutexThumb,
    tint: PALETTE.blue,
    accent: PALETTE.blue,
    component: () => <MinuteXCaseStudy />,
  },
];

const PILLARS = [
  {
    n: "01",
    title: "Research first.",
    body: "Before I prioritize anything, I want to know what real users actually do — not what they say they'll do. I'd rather sit in five usability sessions than guess from a roadmap.",
  },
  {
    n: "02",
    title: "Design is a collaborator.",
    body: "I'm the PM who still opens Figma — not to redesign things, but because I think in flows, friction points, and the gap between what a user expects and what they get.",
  },
  {
    n: "03",
    title: "Push back with evidence.",
    body: "I've felt what bad UX costs a product in retention. So when something needs to change, I can argue for it with research, not opinions.",
  },
];

const DISCIPLINES = [
  "Product Design",
  "UX Research",
  "Product Management",
  "AI Interfaces",
  "Design Systems",
  "Prototyping",
  "Usability Testing",
];

/** Marker-style highlight box in a palette color, with auto-contrast text. */
function Hi({ c, children }: { c: string; children: React.ReactNode }) {
  return (
    <span
      className="rounded-none px-[0.03em] pb-[0.01em] [-webkit-box-decoration-break:clone] [box-decoration-break:clone]"
      style={{ backgroundColor: c, color: readableText(c) }}
    >
      {children}
    </span>
  );
}

/* ───────────────────────────── Nav ───────────────────────────── */

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="fixed inset-x-0 top-4 z-50 px-4 sm:top-5"
    >
      <div
        className={`mx-auto flex max-w-fit items-center gap-1 rounded-full border px-2.5 py-2 backdrop-blur-2xl transition-all duration-300 sm:gap-1.5 sm:px-3 ${
          scrolled
            ? "border-white/60 bg-white/70 shadow-[0_10px_34px_rgba(0,0,0,0.10),inset_0_1px_0_rgba(255,255,255,0.7)]"
            : "border-white/50 bg-white/50 shadow-[0_8px_30px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.6)]"
        }`}
      >
        <nav className="flex items-center gap-0.5 text-[14.5px] font-medium text-[#56524a] sm:gap-1">
          <a
            href="#top"
            aria-current="page"
            className="rounded-full bg-white px-4 py-2 font-semibold text-[#1b1916] shadow-[0_2px_8px_rgba(0,0,0,0.10)]"
          >
            Home
          </a>
          <a href="#work" className="hidden rounded-full px-4 py-2 transition-colors hover:bg-white/50 hover:text-[#1b1916] sm:inline-block">
            Work
          </a>
          <a href="#think" className="hidden rounded-full px-4 py-2 transition-colors hover:bg-white/50 hover:text-[#1b1916] sm:inline-block">
            How I think
          </a>
          <a href="#about" className="hidden rounded-full px-4 py-2 transition-colors hover:bg-white/50 hover:text-[#1b1916] sm:inline-block">
            About
          </a>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-0.5 inline-flex items-center gap-1 rounded-full bg-[#267f53] px-5 py-2 text-[14.5px] font-medium text-[#f6f4ef] transition-transform duration-300 hover:-translate-y-0.5"
          >
            LinkedIn
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </nav>
      </div>
    </motion.header>
  );
}

/* ───────────────────────────── Hero ───────────────────────────── */

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative overflow-hidden px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32">
      {/* hand-drawn pink ribbon sweeping behind the hero */}
      <img
        src={squiggle}
        alt=""
        aria-hidden
        draggable={false}
        className="hero-draw-line pointer-events-none absolute left-1/2 top-[47%] z-0 w-[112%] max-w-none -translate-x-1/2 -translate-y-1/2 select-none"
      />
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 mx-auto flex min-h-[62vh] max-w-[1000px] flex-col items-center justify-center text-center sm:min-h-[clamp(240px,36vw,560px)]"
      >
        {/* text — centered hero */}
        <div className="flex flex-col items-center">
          <h1 className="text-[clamp(2.8rem,6vw,5.5rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#1b1916]">
            <RevealLines
              immediate
              delay={0.15}
              lines={[
                <>Design with intent,</>,
                <>product with <Hi key="x" c={PALETTE.green}>purpose.</Hi></>,
              ]}
            />
          </h1>

          <Reveal immediate delay={0.5} className="mt-8 max-w-xl">
            <p className="text-[20px] leading-[1.6] text-[#56524a] sm:text-[24px]">
              Creating things that make perfect sense to the person using them.
            </p>
          </Reveal>

          <Reveal immediate delay={0.62} className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-[#267f53] px-6 py-3 text-[14px] font-medium text-[#f6f4ef] transition-transform duration-300 hover:-translate-y-0.5"
            >
              See selected work
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        {/* mascot — hidden for now (restore this block to bring it back)
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          className="flex w-full shrink-0 justify-center lg:order-2 lg:w-auto lg:justify-end"
        >
          <img
            src={mascot}
            alt="Katherine's clover mascot waving hello"
            draggable={false}
            className="w-[clamp(280px,44vw,680px)] select-none"
          />
        </motion.div>
        */}
      </motion.div>
    </section>
  );
}

/* ───────────────────────── Marquee strip ───────────────────────── */

function MarqueeStrip() {
  // One "half" of the track must always be wider than the viewport, or the
  // translateX(-50%) loop exposes a gap on wide screens. Repeat the list so a
  // single half comfortably exceeds even ultrawide displays, then duplicate it.
  const half = Array.from({ length: 4 }).flatMap(() => DISCIPLINES);
  const row = [...half, ...half];
  const dots = [PALETTE.blue, PALETTE.green, PALETTE.orange, PALETTE.pink, PALETTE.yellow];
  return (
    <div className="marquee-mask border-y border-black/10 py-5">
      <div className="marquee-track">
        {row.map((d, i) => (
          <span key={i} className="flex items-center" aria-hidden={i >= half.length}>
            <span className="whitespace-nowrap px-6 text-[15px] font-medium tracking-tight text-[#56524a]">
              {d}
            </span>
            <span style={{ color: dots[i % dots.length] }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── Work section ───────────────────────── */

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <Reveal>
      <button
        onClick={onOpen}
        className="group block w-full text-left"
        aria-label={`Open ${project.title} case study`}
      >
        <div
          className="relative aspect-[16/9] overflow-hidden rounded-[20px] ring-1 ring-black/5"
          style={{ backgroundColor: project.tint }}
        >
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]">
              <span className="text-[clamp(1.6rem,3.4vw,2.4rem)] font-semibold tracking-tight text-[#1b1916]">
                {project.title}
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#1b1916]/70">
                Thumbnail coming soon
              </span>
            </div>
          )}
          <div className="absolute right-4 top-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-[#f6f4ef] text-[#1b1916] opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="h-5 w-5" />
          </div>
        </div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-baseline gap-3">
              <span className="text-[13px] font-semibold tabular-nums text-[color:var(--work-muted,#6b665c)]">
                {project.index}
              </span>
              <h3 className="text-[22px] font-semibold tracking-tight text-[color:var(--work-ink,#1b1916)]">
                {project.title}
              </h3>
            </div>
            <p className="mt-2 max-w-md text-[14.5px] leading-[1.6] text-[color:var(--work-body,#56524a)]">
              {project.blurb}
            </p>
          </div>
          <span className="shrink-0 pt-1 text-[13px] font-medium text-[color:var(--work-muted,#6b665c)]">
            {project.year}
          </span>
        </div>
      </button>
    </Reveal>
  );
}

// Very dark grey the Work section eases into as it scrolls (starts on the hero's
// paper color at the top). The text tokens below animate in lockstep so the
// section stays readable the whole way — dark-on-paper to light-on-dark.
const WORK_BG = "#1d1e20";

function WorkSection({ onOpen }: { onOpen: (id: string) => void }) {
  const ref = useRef<HTMLElement>(null);
  // Track this section's own scroll: 0 when its top hits the top of the viewport
  // (i.e. you've just arrived at it), 1 when it has scrolled fully past.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  // Background paper → dark grey, with text tokens that flip from dark-on-light
  // to light-on-dark over the same stretch. Exposed as CSS variables so they
  // cascade to the project cards too.
  const backgroundColor = useTransform(scrollYProgress, [0, 0.35], [PAPER, WORK_BG]);
  const inkVar = useTransform(scrollYProgress, [0, 0.35], ["#1b1916", "#f6f4ef"]);
  const mutedVar = useTransform(scrollYProgress, [0, 0.35], ["#6b665c", "#b3ac9d"]);
  const bodyVar = useTransform(scrollYProgress, [0, 0.35], ["#56524a", "#cbc5b8"]);
  const lineVar = useTransform(
    scrollYProgress,
    [0, 0.35],
    ["rgba(0,0,0,0.10)", "rgba(255,255,255,0.20)"],
  );

  return (
    <motion.section
      ref={ref}
      id="work"
      style={
        {
          backgroundColor,
          "--work-ink": inkVar,
          "--work-muted": mutedVar,
          "--work-body": bodyVar,
          "--work-line": lineVar,
        } as unknown as React.CSSProperties
      }
      className="px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 flex items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-[13px] font-medium uppercase tracking-[0.18em] text-[color:var(--work-muted,#6b665c)]">
              Selected work
            </p>
            <h2 className="max-w-xl text-[clamp(1.8rem,4vw,2.8rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[color:var(--work-ink,#1b1916)]">
              Six products, one through-line:{" "}
              <Hi c={PALETTE.orange}>research before pixels.</Hi>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={() => onOpen(p.id)} />
          ))}
        </div>
      </div>
    </motion.section>
  );
}

/* ───────────────────────── Tools section ───────────────────────── */

type Tool = { img: string; name: string; color: string };

const TOOL_COLUMNS: Tool[][] = [
  [
    { img: figmaTool, name: "Figma", color: PALETTE.green },
    { img: illustratorTool, name: "Illustrator", color: PALETTE.orange },
    { img: hotjarTool, name: "Hotjar", color: PALETTE.pink },
  ],
  [
    { img: chatgptTool, name: "ChatGPT", color: PALETTE.blue },
    { img: jiraTool, name: "Jira", color: PALETTE.orange },
  ],
  [
    { img: mazeTool, name: "Maze", color: PALETTE.pink },
    { img: gsheetsTool, name: "Google Sheets", color: PALETTE.green },
    { img: notionTool, name: "Notion", color: PALETTE.yellow },
  ],
  [
    { img: claudeTool, name: "Claude", color: PALETTE.green },
    { img: photoshopTool, name: "Photoshop", color: PALETTE.blue },
  ],
  [
    { img: gdocsTool, name: "Google Docs", color: PALETTE.orange },
    { img: gslidesTool, name: "Google Slides", color: PALETTE.pink },
  ],
];

const COL_ANIMATIONS: { animation: string; animationDelay: string }[] = [
  { animation: "marquee-up 30s linear infinite", animationDelay: "0s" },
  { animation: "marquee-down 34s linear infinite", animationDelay: "-7s" },
  { animation: "marquee-up 38s linear infinite", animationDelay: "-3s" },
  { animation: "marquee-down 32s linear infinite", animationDelay: "-11s" },
  { animation: "marquee-up 36s linear infinite", animationDelay: "-5s" },
];


function ToolsSection() {
  // Hovered descriptor + live cursor position. The pill is rendered once, fixed
  // to the viewport, so the column's overflow-hidden and the marquee transform
  // never clip it — and it tracks the cursor instead of the moving icon.
  const [tag, setTag] = useState<{ label: string; color: string; rot: number } | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const track = (e: ReactMouseEvent) => setPos({ x: e.clientX, y: e.clientY });

  return (
    <section
      id="tools"
      className="relative overflow-hidden border-t border-black/10 py-24 sm:py-32"
      aria-label="Tools I use"
    >
      {/* section title — same style as every other section */}
      <div className="mx-auto mb-14 max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="mb-3 text-[13px] font-medium uppercase tracking-[0.18em] text-[#6b665c]">
            Toolkit
          </p>
          <h2 className="max-w-xl text-[clamp(1.8rem,4vw,2.8rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1b1916]">
            Tools I've used that{" "}
            <Hi c={PALETTE.blue}>make my work easier.</Hi>
          </h2>
        </Reveal>
      </div>

      {/* full-bleed scrolling collage — tiles scale fluidly with the viewport */}
      <div className="flex justify-center gap-2 px-2 sm:gap-4 lg:gap-5">
        {TOOL_COLUMNS.map((col, ci) => (
          <div
            key={ci}
            className="vmarquee-mask relative h-[clamp(380px,118vw,720px)] w-[clamp(108px,30vw,300px)] shrink-0 overflow-hidden"
          >
            <div className="vmarquee-col" style={COL_ANIMATIONS[ci]}>
              {[...col, ...col].map((t, i) => (
                <div
                  key={i}
                  className="group mb-2 h-[clamp(108px,30vw,300px)] w-[clamp(108px,30vw,300px)] cursor-pointer sm:mb-4 lg:mb-5"
                  onMouseEnter={() =>
                    setTag({ label: t.name, color: t.color, rot: i % 2 ? 6 : -6 })
                  }
                  onMouseMove={track}
                  onMouseLeave={() => setTag(null)}
                >
                  <img
                    src={t.img}
                    alt={t.name}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-90"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* cursor-following descriptor pill — position:fixed keeps it out of the
          column clip + marquee transform, so it stays glued to the cursor while
          the icons keep scrolling underneath. */}
      <AnimatePresence>
        {tag && (
          <motion.div
            className="pointer-events-none fixed z-[60]"
            style={{ left: pos.x, top: pos.y }}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.4 }}
            transition={{ type: "spring", stiffness: 520, damping: 28 }}
          >
            <span
              className="block -translate-x-1/2 -translate-y-[150%] whitespace-nowrap rounded-full px-5 py-2.5 text-[17px] font-semibold shadow-[0_8px_26px_rgba(0,0,0,0.2)]"
              style={{
                backgroundColor: tag.color,
                color: readableText(tag.color),
                rotate: `${tag.rot}deg`,
              }}
            >
              {tag.label}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ──────────────────── How I think + pull quote ──────────────────── */

function LikeableQuote() {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);

  const toggle = () => {
    setLiked((v) => {
      setLikes((n) => (v ? n - 1 : n + 1));
      return !v;
    });
  };

  return (
    <Reveal className="mx-auto mt-24 max-w-3xl text-center">
      <p className="text-[clamp(1.6rem,4vw,2.6rem)] font-semibold leading-[1.2] tracking-[-0.02em] text-[#1b1916]">
        "I design the experience.{" "}
        <Hi c={PALETTE.yellow}>Now I decide what gets built.</Hi>"
      </p>
      <button
        onClick={toggle}
        className="group mt-7 inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-[13px] font-medium text-[#56524a] transition-colors hover:bg-black/5"
        aria-pressed={liked}
      >
        <motion.span
          key={liked ? "on" : "off"}
          initial={{ scale: 0.6 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 18 }}
        >
          <Heart
            className={`h-4 w-4 transition-colors ${liked ? "fill-[#e0564b] text-[#e0564b]" : "text-[#56524a]"}`}
          />
        </motion.span>
        {liked ? "Liked" : "Tap to like"}
        <span className="tabular-nums text-[#6b665c]">{likes}</span>
      </button>
    </Reveal>
  );
}

function ThinkSection() {
  return (
    <section id="think" className="border-t border-black/10 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-3 text-[13px] font-medium uppercase tracking-[0.18em] text-[#6b665c]">
            How I think
          </p>
          <h2 className="max-w-2xl text-[clamp(1.8rem,4vw,2.8rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1b1916]">
            The longer I worked in design, the more I noticed I was always asking the question{" "}
            <Hi c={PALETTE.pink}>nobody else was.</Hi>
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.08}>
              <div className="border-t border-black/15 pt-6">
                <span className="text-[13px] font-semibold tabular-nums text-[#6b665c]">{p.n}</span>
                <h3 className="mt-3 text-[20px] font-semibold tracking-tight text-[#1b1916]">
                  {p.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#56524a]">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <LikeableQuote />
      </div>
    </section>
  );
}

/* ───────────────────────── About section ───────────────────────── */

function AboutSection() {
  return (
    <section id="about" className="border-t border-black/10 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <div className="relative">
            <img
              src={photo}
              alt="Katherine Natalia"
              className="aspect-[4/5] w-full rounded-[24px] object-cover ring-1 ring-black/10"
              style={{ objectPosition: "58% 22%" }}
            />
            <div className="absolute -bottom-4 -right-4 rounded-2xl bg-[#1b1916] px-5 py-3 text-[#f6f4ef] shadow-xl">
              <p className="text-[12px] uppercase tracking-[0.16em] text-[#a8a294]">Based in</p>
              <p className="text-[15px] font-semibold">Jakarta, ID</p>
            </div>
          </div>
        </Reveal>

        <div className="md:col-span-7">
          <Reveal>
            <p className="mb-3 text-[13px] font-medium uppercase tracking-[0.18em] text-[#6b665c]">
              About
            </p>
            <p className="text-[clamp(1.4rem,2.6vw,2rem)] font-medium leading-[1.35] tracking-[-0.01em] text-[#1b1916]">
              I started in design because I loved how things look and feel. Three years of wireframes,
              usability tests, and research sessions later, I moved into product — because I wanted to
              decide <Hi c={PALETTE.orange}>what we build,</Hi> not just how it looks.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3">
            {[
              { k: "5+", v: "years across design & product" },
              { k: "Research-led", v: "every decision, every sprint" },
              { k: "AI-assisted", v: "to research, synthesize & ship faster" },
            ].map((s) => (
              <div key={s.k} className="border-t border-black/15 pt-4">
                <p className="text-[22px] font-semibold tracking-tight text-[#1b1916]">{s.k}</p>
                <p className="mt-1 text-[13px] leading-snug text-[#6b665c]">{s.v}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Contact footer ───────────────────────── */

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <footer id="contact" className="border-t border-black/10 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-4 text-[13px] font-medium uppercase tracking-[0.18em] text-[#6b665c]">
            Let's talk
          </p>
          <h2 className="text-[clamp(2.2rem,6.5vw,5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-[#1b1916]">
            Got a product that deserves{" "}
            <Hi c={PALETTE.green}>better thinking?</Hi>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex flex-wrap items-center gap-3">
          <button
            onClick={copy}
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#267f53] px-6 py-3.5 text-[15px] font-medium text-[#f6f4ef] transition-transform duration-300 hover:-translate-y-0.5"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied to clipboard" : EMAIL}
          </button>
          <a
            href="/portfolio.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#267f53] px-6 py-3.5 text-[15px] font-medium text-[#267f53] transition-colors duration-300 hover:bg-[#267f53]/10"
          >
            View other portfolio <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-black/10 pt-8 text-[13px] text-[#6b665c] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Katherine Natalia. Designed & built with care.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-[#1b1916]">
              LinkedIn
            </a>
            <a href={MEDIUM} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-[#1b1916]">
              Medium
            </a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-[#1b1916]">
              WhatsApp
            </a>
            <a href={`mailto:${EMAIL}`} className="link-underline hover:text-[#1b1916]">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ───────────────────────────── Page ───────────────────────────── */

export function Landing() {
  const [openId, setOpenId] = useState<string | null>(null);
  const openProject = PROJECTS.find((p) => p.id === openId);

  // Deep-link support: /#case=<id> opens that case study (shareable links).
  useEffect(() => {
    const sync = () => {
      const m = window.location.hash.match(/case=([\w-]+)/);
      setOpenId(m && PROJECTS.some((p) => p.id === m[1]) ? m[1] : null);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const open = (id: string) => {
    window.history.replaceState(null, "", `#case=${id}`);
    setOpenId(id);
  };
  const close = () => {
    window.history.replaceState(null, "", window.location.pathname);
    setOpenId(null);
  };

  return (
    <div className="paper-bg grain relative min-h-screen w-full overflow-x-hidden font-system text-[#1b1916]">
      {!openId && <Nav />}
      <main className="relative z-[2]" hidden={!!openId}>
        <Hero />
        <MarqueeStrip />
        <WorkSection onOpen={open} />
        <ToolsSection />
        <ThinkSection />
        <AboutSection />
        <Contact />
      </main>

      <CaseStudyReader
        open={!!openId}
        title={openProject ? openProject.title : ""}
        accent={openProject?.accent}
        onClose={close}
      >
        {openProject ? openProject.component() : null}
      </CaseStudyReader>
    </div>
  );
}
