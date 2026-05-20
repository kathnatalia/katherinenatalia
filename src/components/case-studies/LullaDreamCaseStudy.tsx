import { motion } from "framer-motion";
import lullaLogo from "@/assets/lulladream-logo.png";
import lullaThumbnail from "@/assets/lulladream-thumbnail.png";
import meffysLogo from "@/assets/meffys-awards-logo.png";
import { FadeInSection } from "./FadeInSection";

const ACCENT = "#DCFB6C"; // lime
const LULLA_PURPLE = "#5B5FE9"; // LullaDream brand purple
const LILAC = "#D9C8FF";
const MINT = "#CFE8D4";
const PEACH = "#F5D4A8";
const SOFT_BLUE = "#D6DEF2";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-3 text-[12px] font-medium text-neutral-500">
      {children} <span className="ml-1">↘</span>
    </div>
  );
}

function Pill({ children, bg = "white" }: { children: React.ReactNode; bg?: string }) {
  return (
    <span
      className="inline-flex items-center rounded-full border border-neutral-200 px-3 py-1 text-[12px] font-medium text-neutral-800"
      style={{ background: bg }}
    >
      {children}
    </span>
  );
}

function StatCard({
  label,
  value,
  bg,
}: {
  label: string;
  value: string;
  bg: string;
}) {
  return (
    <div
      className="rounded-2xl p-5"
      style={{ background: bg }}
    >
      <div className="text-[11px] font-medium uppercase tracking-wider text-neutral-700/80">
        {label}
      </div>
      <div className="mt-2 text-[28px] font-semibold leading-none text-neutral-900">
        {value}
      </div>
    </div>
  );
}

export function LullaDreamCaseStudy() {
  return (
    <div className="bg-white font-system text-neutral-900">
      {/* HERO — LullaDream purple */}
      <FadeInSection className="px-10 py-16 text-white" style={{ background: LULLA_PURPLE }}>
        <div className="mx-auto max-w-3xl">
          <img
            src={lullaLogo}
            alt="LullaDream logo"
            className="mb-8 h-14 w-auto rounded-lg bg-white/95 px-3 py-2 shadow-sm"
          />
          <div className="text-[12px] font-medium text-white/70">
            Before we dive in — here's the
          </div>
          <h1 className="mt-2 text-[56px] font-semibold leading-[1.05] tracking-tight">
            LullaDream <span className="inline-block">🌙</span>
          </h1>
          <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-white/85">
            An <span className="font-semibold text-white">AI bedtime story platform</span>{" "}
            helping busy parents give their children a meaningful, screen-free bedtime —
            through stories <span className="font-semibold text-white">narrated in their own voice</span>,
            even when they can't be there.
          </p>

          <div className="mt-10 overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-2xl">
            <img
              src={lullaThumbnail}
              alt="LullaDream product screens showcase"
              className="h-auto w-full"
            />
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 text-[13px]">
            <div>
              <div className="text-white/50">My Role</div>
              <div className="mt-1 text-white">Jr. Product Manager & Research Lead</div>
            </div>
            <div>
              <div className="text-white/50">Team</div>
              <div className="mt-1 text-white">3 UI/UX Designers · I led the project</div>
            </div>
            <div>
              <div className="text-white/50">Company</div>
              <div className="mt-1 text-white">PT. LinkIT360, Jakarta</div>
            </div>
            <div>
              <div className="text-white/50">Status</div>
              <div className="mt-1 text-white">Web portal live · APK in testing</div>
            </div>
            <div className="col-span-2">
              <div className="text-white/50">Research</div>
              <div className="mt-1 text-white">
                Usability Testing via Maze (12 users, Jun 2025) · Pricing Research (5 respondents, Feb–Mar 2026)
              </div>
            </div>
          </div>
          <div className="mt-8">
            <a
              href="https://lulladream.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/30 px-5 py-2.5 text-[13px] font-semibold text-white transition-all hover:bg-white/25"
            >
              Visit Product ↗ lulladream.ai
            </a>
          </div>
        </div>
      </FadeInSection>

      {/* RECOGNITION — MEFFYS 2026 */}
      <FadeInSection className="border-b border-neutral-200 bg-gradient-to-b from-white to-neutral-50 px-10 py-12">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>Recognition</SectionLabel>
          <div className="flex flex-col items-center gap-6 rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm md:flex-row md:items-center md:gap-8 md:p-10">
            <img
              src={meffysLogo}
              alt="MEFFYS 2026 Awards logo"
              className="h-28 w-auto shrink-0 object-contain"
            />
            <div className="text-center md:text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-800 ring-1 ring-amber-200">
                🏆 Runner-up · 2nd Place
              </div>
              <h3 className="mt-3 text-[22px] font-semibold leading-tight tracking-tight text-neutral-900">
                MEFFYS 2026 Award — Content & Advertising
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-neutral-700">
                LullaDream was named runner-up in the{" "}
                <span className="font-semibold text-neutral-900">
                  MEFFYS 2026 Content & Advertising
                </span>{" "}
                category — an annual award by the{" "}
                <span className="font-semibold">Mobile Ecosystem Forum</span> recognizing the
                most creative and innovative mobile content and advertising products,
                voted on by professionals across the global mobile ecosystem.
              </p>
            </div>
          </div>
        </div>
      </FadeInSection>

      {/* PROBLEM */}
      <FadeInSection className="px-10 py-14">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>The Problem</SectionLabel>
          <h2 className="text-[36px] font-semibold leading-tight tracking-tight">
            Parents wanted bedtime routines —{" "}
            <span
              className="inline-block rounded-xl px-2 pb-1"
              style={{ background: LILAC, color: "#4B2EAE" }}
            >
              existing apps
            </span>{" "}
            felt generic.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-neutral-700">
            No personalization, no familiar voice, no emotional connection. The real
            question wasn't <em>"do parents want bedtime stories?"</em> It was:{" "}
            <span className="font-semibold text-neutral-900">
              will they feel connected enough to make this a nightly habit — and pay for it?
            </span>
          </p>

          <div className="mt-8 rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
            <SectionLabel>What I Did</SectionLabel>
            <p className="text-[14px] leading-relaxed text-neutral-700">
              I personally designed the UT scenarios, moderated all Maze sessions, led
              synthesis, and defined the improvement backlog. My 3 designers observed
              sessions and captured notes.{" "}
              <span className="font-semibold text-neutral-900">
                I made the final call on what shipped, what got cut, and what moved to v2.
              </span>
            </p>
          </div>
        </div>
      </FadeInSection>

      {/* RESEARCH FINDINGS */}
      <FadeInSection className="bg-neutral-50 px-10 py-14">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>Research Findings</SectionLabel>
          <h2 className="text-[28px] font-semibold leading-tight tracking-tight">
            Usability Testing
          </h2>
          <p className="mt-2 text-[13px] text-neutral-600">
            12 parents & caregivers · ages 25–40 · urban Java & Bali
          </p>

          {/* Table */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <div className="grid grid-cols-4 bg-neutral-100 px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-600">
              <div>Feature</div>
              <div className="text-right">Success</div>
              <div className="text-right">Drop-off</div>
              <div className="text-right">Misclick</div>
            </div>
            {[
              ["Voice Cloning", "100%", "0%", "42.6%"],
              ["Story Generator", "100%", "0%", "14.3%"],
              ["Voice Template", "100%", "0%", "27.3%"],
            ].map(([f, s, d, m]) => (
              <div
                key={f}
                className="grid grid-cols-4 border-t border-neutral-100 px-5 py-3.5 text-[13px] text-neutral-800"
              >
                <div className="font-medium">{f}</div>
                <div className="text-right">{s}</div>
                <div className="text-right">{d}</div>
                <div className="text-right font-semibold">{m}</div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-[14px] leading-relaxed text-neutral-700">
            All flows completed. But the{" "}
            <span className="font-semibold">misclick rates told the real story</span> —
            users were exploring, not navigating. Three insights shaped every major
            decision after this.
          </p>

          {/* Three insights */}
          <div className="mt-8 space-y-5">
            {/* Insight 1 */}
            <div
              className="rounded-2xl p-6"
              style={{ background: ACCENT }}
            >
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-neutral-900">
                Insight #1
              </div>
              <h3 className="mt-2 text-[18px] font-semibold leading-snug text-neutral-900">
                The free trial is the highest-stakes moment in the product.
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-neutral-800">
                Free trial sessions averaged{" "}
                <span className="font-semibold">178.6s</span> — users were genuinely
                exploring. But they kept tapping story card thumbnails that weren't
                fully interactive. A failed first tap in a free trial breaks trust
                before any value is felt.{" "}
                <span className="font-semibold">
                  Flagged High Priority. Fixed before beta.
                </span>
              </p>
            </div>

            {/* Insight 2 */}
            <div
              className="rounded-2xl p-6"
              style={{ background: LILAC }}
            >
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-[#4B2EAE]">
                Insight #2
              </div>
              <h3 className="mt-2 text-[18px] font-semibold leading-snug text-neutral-900">
                Voice cloning triggered an emotional trust question.
              </h3>
              <blockquote className="mt-4 border-l-2 border-[#4B2EAE]/40 pl-4 text-[14px] italic leading-relaxed text-neutral-800">
                "The voice sounds like me, but I'm not sure it{" "}
                <em>feels</em> like me. My kids know the difference."
              </blockquote>
              <p className="mt-4 text-[13.5px] leading-relaxed text-neutral-800">
                Users weren't questioning the tech — they were questioning whether AI
                could carry emotional weight. We were framing voice cloning as a{" "}
                <em>feature</em>. They needed it framed as{" "}
                <span className="font-semibold">
                  a way to stay present for your child
                </span>
                . A separate user asked where their voice recording goes and whether
                they could delete it. We had no consent flag at that point.{" "}
                <span className="font-semibold">Added pre-beta.</span>
              </p>
            </div>

            {/* Insight 3 */}
            <div
              className="rounded-2xl p-6"
              style={{ background: MINT }}
            >
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-[#1f5d36]">
                Insight #3
              </div>
              <h3 className="mt-2 text-[18px] font-semibold leading-snug text-neutral-900">
                Users wanted to bring their own stories.
              </h3>
              <blockquote className="mt-4 border-l-2 border-[#1f5d36]/40 pl-4 text-[14px] italic leading-relaxed text-neutral-800">
                "What if I could put in my own family story? The one my mom used to
                tell me?"
              </blockquote>
              <p className="mt-4 text-[13.5px] leading-relaxed text-neutral-800">
                High demand, real signal — but too complex for v1 scope.{" "}
                <span className="font-semibold">Validated and backlogged for v2.</span>
              </p>
            </div>
          </div>
        </div>
      </FadeInSection>

      {/* PRICING RESEARCH */}
      <FadeInSection className="px-10 py-14">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>Pricing Research</SectionLabel>
          <h2 className="text-[28px] font-semibold leading-tight tracking-tight">
            5 respondents · Feb–Mar 2026
          </h2>

          <blockquote
            className="mt-6 rounded-2xl p-6 text-[15px] leading-relaxed text-neutral-900"
            style={{ background: ACCENT }}
          >
            <span className="text-[24px] leading-none">"</span>
            I want to try the story generator first. If my daughter loves it,{" "}
            <span className="font-semibold">then I'll subscribe."</span>
          </blockquote>

          <p className="mt-6 text-[14px] leading-relaxed text-neutral-700">
            Users liked the concept but needed to{" "}
            <span className="font-semibold">experience value before paying</span>. The
            AI Story Generator was the #1 pull feature — and it was behind the paywall.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <StatCard label="Expected price" value="Rp30–50K" bg={SOFT_BLUE} />
            <StatCard label="Acceptable" value="Rp29–49K" bg={MINT} />
            <StatCard label="Launch price" value="Rp39–49K" bg={ACCENT} />
            <StatCard label="Top plans" value="Monthly + Family" bg={PEACH} />
          </div>
        </div>
      </FadeInSection>

      {/* KEY DECISIONS */}
      <FadeInSection className="bg-neutral-50 px-10 py-14">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>The Key Decisions</SectionLabel>
          <h2 className="text-[28px] font-semibold leading-tight tracking-tight">
            What we shipped, cut, and pushed to v2.
          </h2>

          <div className="mt-6 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <div className="grid grid-cols-[1.6fr_0.7fr_2fr] bg-neutral-100 px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-600">
              <div>Decision</div>
              <div>Outcome</div>
              <div>Why</div>
            </div>
            {[
              ["Full card tap interaction", "✅ Pre-beta", "First failed tap in free trial costs conversion"],
              ["Privacy consent for voice data", "✅ Pre-beta", "Non-negotiable trust signal before launch"],
              ["7-day full-access free trial", "✅ Recommended", "Partial trial creates doubt — users need the 'aha moment'"],
              ["AI Story Generator in trial", "✅ 1 attempt", "Strongest pull feature — locking it killed motivation"],
              ["Custom story input", "🔜 v2", "High demand — scoped out due to AI pipeline complexity"],
              ["Childlike voice options", "🔜 v2", "Non-urgent per UT data — adult voices first"],
            ].map(([d, o, w]) => (
              <div
                key={d}
                className="grid grid-cols-[1.6fr_0.7fr_2fr] gap-3 border-t border-neutral-100 px-5 py-4 text-[13px] text-neutral-800"
              >
                <div className="font-medium">{d}</div>
                <div className="text-neutral-700">{o}</div>
                <div className="text-neutral-600">{w}</div>
              </div>
            ))}
          </div>

          <div
            className="mt-8 rounded-2xl p-6"
            style={{ background: LILAC }}
          >
            <div className="text-[12px] font-semibold uppercase tracking-wider text-[#4B2EAE]">
              The Hardest Call
            </div>
            <p className="mt-3 text-[14px] leading-relaxed text-neutral-900">
              The AI Story Generator was our most-wanted feature — obvious to lock
              behind premium. But research showed users hesitated because they
              couldn't prove value to themselves first. I recommended one free
              attempt.{" "}
              <span className="font-semibold">Value before paywall.</span>
            </p>
          </div>
        </div>
      </FadeInSection>

      {/* WHAT SHIPPED */}
      <FadeInSection className="px-10 py-14">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>What Shipped</SectionLabel>
          <h2 className="text-[28px] font-semibold leading-tight tracking-tight">
            The product that went live.
          </h2>

          <div className="mt-6 flex flex-wrap gap-2">
            <Pill bg={ACCENT}>AI Bedtime Story Library</Pill>
            <Pill bg={LILAC}>AI Story Generator</Pill>
            <Pill bg={MINT}>Voice Cloning</Pill>
            <Pill bg={PEACH}>Voice Template Library</Pill>
            <Pill bg={SOFT_BLUE}>7-day Full-Access Trial</Pill>
            <Pill>Monthly · Family · Annual</Pill>
            <Pill>Rp39K–49K / month</Pill>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-neutral-200 bg-white p-5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                Web Portal
              </div>
              <div className="mt-2 flex items-center gap-2 text-[15px] font-semibold text-neutral-900">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
                Live
              </div>
            </div>
            <div className="rounded-2xl border border-neutral-200 bg-white p-5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                Android APK
              </div>
              <div className="mt-2 flex items-center gap-2 text-[15px] font-semibold text-neutral-900">
                <span className="inline-block h-2 w-2 rounded-full bg-amber-500" />
                In Testing
              </div>
            </div>
          </div>
        </div>
      </FadeInSection>

      {/* REFLECTION */}
      <FadeInSection className="bg-black px-10 py-16 text-white">
        <div className="mx-auto max-w-3xl">
          <div className="mb-3 text-[12px] font-medium text-white/50">
            Reflection ↘
          </div>
          <h2 className="text-[32px] font-semibold leading-tight tracking-tight">
            What I'd do differently — and what I learned.
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-white/50">
                What I'd do differently
              </div>
              <p className="mt-3 text-[14px] leading-relaxed text-white/85">
                Our research skewed heavily toward mothers. The emotional framing —{" "}
                <em>"stay present for your child"</em> — was shaped almost entirely by
                that group. Whether fathers respond to the same hook is something we
                answered with assumption, not data.{" "}
                <span className="font-semibold text-white">
                  I'd fix that in the next research round.
                </span>
              </p>
            </div>
            <div
              className="rounded-2xl p-6 text-neutral-900"
              style={{ background: ACCENT }}
            >
              <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-800">
                What I learned
              </div>
              <p className="mt-3 text-[14px] leading-relaxed">
                A paywall that appears before the user's "aha moment" doesn't just
                lose the conversion — it creates doubt about a product they might
                have loved. As PM, my job isn't just deciding what ships. It's
                deciding{" "}
                <span className="font-semibold">
                  when trust has been earned enough to ask someone to pay.
                </span>
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-12 text-center text-[12px] text-white/40"
          >
            — End of case study —
          </motion.div>
        </div>
      </FadeInSection>
    </div>
  );
}
