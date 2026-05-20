import { createFileRoute } from "@tanstack/react-router";
import { MenuBar } from "@/components/desktop/MenuBar";
import { NavBar } from "@/components/desktop/NavBar";
import { PageTransition } from "@/components/PageTransition";
import { EtheralShadow } from "@/components/ui/etheral-shadow";
import figma from "@/assets/tools/figma.png";
import illustrator from "@/assets/tools/illustrator.png";
import photoshop from "@/assets/tools/photoshop.png";
import gdocs from "@/assets/tools/gdocs.png";
import gsheets from "@/assets/tools/gsheets.png";
import gslides from "@/assets/tools/gslides.png";
import hotjar from "@/assets/tools/hotjar.jpg";
import notion from "@/assets/tools/notion.png";
import jira from "@/assets/tools/jira.png";
import maze from "@/assets/tools/maze.webp";
import chatgpt from "@/assets/tools/chatgpt.png";
import claude from "@/assets/tools/claude.png";

export const Route = createFileRoute("/tools")({
  head: () => ({
    meta: [
      { title: "Tools — Katherine Natalia" },
      {
        name: "description",
        content:
          "The product, design, and research tools Katherine uses day-to-day.",
      },
      { property: "og:title", content: "Tools — Katherine Natalia" },
      {
        property: "og:description",
        content: "Product, design, research, and AI tools in Katherine's stack.",
      },
    ],
  }),
  component: ToolsRoute,
});

const pipeline = [
  {
    stage: "Discovery (User Research)",
    tools: ["ChatGPT (Synthesis)", "Gemini (Insights)"],
    bg: "rgba(234,228,247,0.18)",
    border: "rgba(200,185,240,0.25)",
    titleColor: "#2D1A6B",
  },
  {
    stage: "Market & Product Strategy",
    tools: ["Claude (Critique)", "Midjourney (Mockups)"],
    bg: "rgba(235,243,212,0.18)",
    border: "rgba(180,210,140,0.25)",
    titleColor: "#3A5A10",
  },
  {
    stage: "PRD & Wireframing",
    tools: ["Google Docs & Slides (Generation)", "Figma Make (Quick Screens)"],
    bg: "rgba(243,230,213,0.18)",
    border: "rgba(220,185,150,0.25)",
    titleColor: "#6B3A10",
  },
  {
    stage: "Implementation Support",
    tools: ["Jira (Timeline)", "Jira (Backlog List)", "Jira (Sprint)"],
    bg: "rgba(216,232,245,0.18)",
    border: "rgba(160,200,230,0.25)",
    titleColor: "#0B4A8A",
  },
  {
    stage: "Analysis & Metrics",
    tools: ["Notion (Summary Notes)", "Google Sheets (Priority List, Market Research Data & Transparency Updates to Business Users)"],
    bg: "rgba(242,221,230,0.18)",
    border: "rgba(210,170,190,0.25)",
    titleColor: "#5C0A36",
  },
];

const tools: { name: string; img: string; desc: string }[] = [
  { name: "Figma", img: figma, desc: "Figma Make (AI generation), Design Crit" },
  { name: "AI", img: illustrator, desc: "Design assets, mockup visuals" },
  { name: "PS", img: photoshop, desc: "Image editing, visual assets" },
  { name: "Jira", img: jira, desc: "AI-summaries, auto-prioritization" },
  { name: "Notion", img: notion, desc: "MoM Summary & Team to-do-list" },
  { name: "Maze", img: maze, desc: "Survey sentiment analysis, pattern" },
  { name: "Hotjar", img: hotjar, desc: "User behavior data checking" },
  { name: "ChatGPT", img: chatgpt, desc: "Strategy brain, user survey analysis" },
  { name: "Claude", img: claude, desc: "Content analysis, complex reasoning" },
  { name: "G-Docs", img: gdocs, desc: "AI-assisted text synthesis, templates" },
  { name: "G-Sheets", img: gsheets, desc: "AI-assisted text synthesis, templates" },
  { name: "G-Slides", img: gslides, desc: "AI-assisted text synthesis, templates" },
];

function ToolsRoute() {
  return (
    <div className="desktop-bg min-h-screen font-system relative">
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <EtheralShadow color="rgba(80, 130, 220, 0.55)" animation={{ scale: 100, speed: 90 }} noise={{ opacity: 0.1, scale: 1.2 }} sizing="fill" style={{ width: '100%', height: '100%' }} />
      </div>
      <MenuBar />
      <NavBar />
      <PageTransition>
        {/* Hero */}
        <section className="px-6 pb-10 pt-16 sm:px-10 sm:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
              AI-Integrated Product Management Stack
            </p>
            <h1 className="font-system text-[28px] font-bold leading-[1.1] tracking-tight text-neutral-900 sm:text-[40px] md:text-[52px] md:leading-[1.05]">
              Enhancing every stage of product, from discovery to delivery, with AI.
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-[14px] leading-relaxed text-neutral-600 sm:text-[15px]">
              I leverage modern AI tools across my workflow to accelerate decision-making, synthesize insights, and build faster.
            </p>
          </div>
        </section>

        {/* Pipeline */}
        <div className="mx-auto max-w-6xl px-6 pb-12 sm:px-10">
          <div className="flex flex-col items-stretch gap-2 md:flex-row md:items-stretch md:gap-0">
            {pipeline.map((step, i) => (
              <div key={step.stage} className="flex items-stretch md:flex-1">
                <div
                  className="flex flex-1 flex-col rounded-2xl p-5 shadow-sm backdrop-blur-xl"
                  style={{
                    background: step.bg,
                    border: `1px solid ${step.border}`,
                    boxShadow: "0 4px 16px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.5)",
                  }}
                >
                  <p className="mb-2 text-[13px] font-semibold leading-snug" style={{ color: step.titleColor }}>
                    {step.stage}
                  </p>
                  {step.tools.map((t) => (
                    <p key={t} className="text-[12px] leading-snug text-neutral-500">
                      {t}
                    </p>
                  ))}
                </div>
                {i < pipeline.length - 1 && (
                  <div className="hidden items-center px-1 text-neutral-400 md:flex">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Tool cards */}
        <div className="mx-auto max-w-5xl px-6 pb-24 sm:px-10">
          <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6">
            {tools.map((t) => (
              <div
                key={t.name}
                className="flex flex-col items-start gap-2 rounded-2xl border border-white/60 bg-white/70 p-4 shadow-sm backdrop-blur-md transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm">
                  <img
                    src={t.img}
                    alt={t.name}
                    loading="lazy"
                    width={48}
                    height={48}
                    className="h-full w-full object-contain p-1"
                  />
                </div>
                <p className="text-[13px] font-semibold text-neutral-800">{t.name}</p>
                <p className="text-[11px] leading-snug text-neutral-500">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </PageTransition>
    </div>
  );
}
