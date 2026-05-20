import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";

function TypewriterTitle() {
  // Build the heading from segments so we can animate plain + highlighted spans together.
  const segments: { text: string; highlight?: "purple" | "lime" }[] = [
    { text: "Turning " },
    { text: "Ideas", highlight: "purple" },
    { text: " Into " },
    { text: "Digital", highlight: "lime" },
    { text: " Products" },
  ];
  const fullText = segments.map((s) => s.text).join("");
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count >= fullText.length) return;
    const t = setTimeout(() => setCount((c) => c + 1), 55);
    return () => clearTimeout(t);
  }, [count, fullText.length]);

  // Render each segment with the substring of typed characters that fall in its range.
  let cursor = 0;
  const done = count >= fullText.length;

  return (
    <h1 className="font-system text-[32px] font-bold leading-[1.1] tracking-tight text-neutral-900 sm:text-[44px] md:text-[56px] md:leading-[1.05]">
      {segments.map((seg, i) => {
        const start = cursor;
        const end = cursor + seg.text.length;
        cursor = end;
        const visible = Math.max(0, Math.min(count, end) - start);
        if (visible === 0) return null;
        const shown = seg.text.slice(0, visible);
        if (seg.highlight === "purple") {
          return (
            <span
              key={i}
              className="inline-block rounded-2xl bg-[#D9C8FF] px-2 pb-1 text-[#4B2EAE] sm:px-4"
            >
              {shown}
            </span>
          );
        }
        if (seg.highlight === "lime") {
          return (
            <span
              key={i}
              className="inline-block rounded-2xl bg-[#DCFB6C] px-2 pb-1 text-neutral-900 sm:px-4"
            >
              {shown}
            </span>
          );
        }
        return <span key={i}>{shown}</span>;
      })}
      <span
        className={`ml-1 inline-block h-[0.9em] w-[3px] -mb-1 bg-neutral-800 align-middle ${
          done ? "animate-pulse" : ""
        }`}
      />
    </h1>
  );
}
import { Link } from "@tanstack/react-router";
import { MenuBar } from "@/components/desktop/MenuBar";
import { Dock } from "@/components/desktop/Dock";
import { ClockWidget } from "@/components/desktop/ClockWidget";

import { DesktopFolder } from "@/components/desktop/DesktopFolder";
import { CaseStudyWindow } from "@/components/modals/CaseStudyWindow";
import { LullaDreamCaseStudy } from "@/components/case-studies/LullaDreamCaseStudy";
import { SpeakEasyCaseStudy } from "@/components/case-studies/SpeakEasyCaseStudy";
import { BookSnapCaseStudy } from "@/components/case-studies/BookSnapCaseStudy";
import { KimeeCaseStudy } from "@/components/case-studies/KimeeCaseStudy";
import { GetWellSoonCaseStudy } from "@/components/case-studies/GetWellSoonCaseStudy";
import { AboutMePage } from "@/components/case-studies/AboutMePage";
import { FOLDERS } from "@/components/desktop/folderData";
import { EtheralShadow } from "@/components/ui/etheral-shadow";


export function Desktop() {
  const [selected, setSelected] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [glow, setGlow] = useState({ x: 0, y: 0, visible: false });
  const glowRef = useRef({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    glowRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    setGlow({ x: e.clientX - rect.left, y: e.clientY - rect.top, visible: true });
  }, []);

  const openFolder = FOLDERS.find((f) => f.id === openId);

  return (
    <div
      className="desktop-bg relative min-h-screen w-full overflow-x-hidden md:h-screen md:overflow-hidden"
      onClick={() => setSelected(null)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setGlow((g) => ({ ...g, visible: false }))}
    >
      {/* ethereal animated background */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <EtheralShadow
          color="rgba(80, 130, 220, 0.55)"
          animation={{ scale: 100, speed: 90 }}
          noise={{ opacity: 0.1, scale: 1.2 }}
          sizing="fill"
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      <MenuBar />

      {/* ambient cursor glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        style={{ opacity: glow.visible ? 1 : 0, transition: "opacity 0.4s ease" }}
        aria-hidden
      >
        <div
          style={{
            position: "absolute",
            left: glow.x,
            top: glow.y,
            width: 700,
            height: 700,
            transform: "translate(-50%, -50%)",
            background:
              "radial-gradient(circle, rgba(100,120,220,0.13) 0%, rgba(140,100,220,0.07) 35%, transparent 70%)",
            transition: "left 0.08s ease-out, top 0.08s ease-out",
          }}
        />
      </div>

      {/* desktop canvas */}
      <div className="relative w-full pt-7 pb-32 md:h-full md:pb-0">
        {/* center rounded navbar */}
        <nav className="sticky top-7 z-30 mt-3 flex w-full justify-center px-2 md:absolute md:left-1/2 md:top-12 md:mt-0 md:w-auto md:-translate-x-1/2 md:px-0">
          <ul className="flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full border border-white/40 bg-white/60 px-2 py-1.5 shadow-[0_8px_24px_rgba(15,23,42,0.12)] backdrop-blur-md">
            {[
              { label: "Home", to: "/" as const },
              { label: "About Me", to: "/about" as const },
              { label: "Work Experience", to: "/work-experience" as const },
              { label: "Tools", to: "/tools" as const },
            ].map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  onClick={(e) => e.stopPropagation()}
                  activeOptions={{ exact: true }}
                  activeProps={{ className: "bg-white text-neutral-900 shadow-sm" }}
                  className="block rounded-full px-3 py-1.5 text-[11px] font-medium text-neutral-700 transition-colors hover:bg-white/80 hover:text-neutral-900 sm:px-4 sm:text-[12px]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* hero title */}
        <motion.div
          className="pointer-events-none relative z-10 mx-auto mt-16 max-w-[92vw] px-4 text-center md:absolute md:left-1/2 md:top-56 md:mt-0 md:max-w-none md:-translate-x-1/2 md:px-0"
          animate={{ y: [0, -6, 0, 4, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        >
          <TypewriterTitle />
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease: "easeOut" }}
            className="mx-auto mt-4 max-w-xl text-[14px] leading-relaxed text-neutral-700 sm:text-[15px] sm:mt-5"
          >
            From concept, UX, content, and launch — I help products come to life.
          </motion.p>
        </motion.div>

        {/* selected works label + folders — shared wrapper keeps label width in sync */}
        <div className="relative z-10 mt-10 flex flex-col items-center px-4 md:absolute md:left-1/2 md:top-[430px] md:mt-0 md:-translate-x-1/2 md:px-0">

          <div className="flex flex-wrap items-start justify-center gap-4 md:flex-nowrap md:gap-5">
            {FOLDERS.map((f) => (
              <DesktopFolder
                key={f.id}
                folder={f}
                selected={selected === f.id}
                onSelect={() => setSelected(f.id)}
                onOpen={() => setOpenId(f.id)}
              />
            ))}
          </div>
        </div>
      </div>

      <Dock />

      <CaseStudyWindow
        open={!!openId}
        title={
          openId === "about"
            ? "about_me.txt"
            : openFolder
              ? `${openFolder.label} — Case Study`
              : ""
        }
        onClose={() => setOpenId(null)}
      >
        {openId === "about" ? (
          <AboutMePage />
        ) : openId === "lulladream" ? (
          <LullaDreamCaseStudy />
        ) : openId === "speakeasy" ? (
          <SpeakEasyCaseStudy />
        ) : openId === "booksnap" ? (
          <BookSnapCaseStudy />
        ) : openId === "kimee" ? (
          <KimeeCaseStudy />
        ) : openId === "getwellsoon" ? (
          <GetWellSoonCaseStudy />
        ) : openFolder ? (
          <div className="p-10">
            <div
              className="mb-6 inline-block rounded-md px-3 py-1 text-[11px] font-semibold uppercase tracking-wider"
              style={{ background: openFolder.color, color: "#1a1a1a" }}
            >
              {openFolder.sublabel}
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-neutral-900">
              {openFolder.label}
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-neutral-600">
              Case study coming soon. Send me your copy and I'll wire it into this window.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="aspect-[4/3] rounded-lg"
                  style={{ background: openFolder.color, opacity: 0.4 }}
                />
              ))}
            </div>
          </div>
        ) : null}
      </CaseStudyWindow>
    </div>
  );
}
