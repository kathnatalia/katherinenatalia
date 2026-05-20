import { motion } from "framer-motion";
import speakLogo from "@/assets/speakeasy-logo.png";
import speakThumbnail from "@/assets/speakeasy-thumbnail.png";
import { FadeInSection } from "./FadeInSection";

const ACCENT = "#DCFB6C"; // lime
const SE_PURPLE = "#8B7CF6"; // SpeakEasy lavender from logo
const SE_ORANGE = "#F26B2C"; // Renald the fox
const SE_BLUE = "#3FA7E8"; // SpeakEasy sky blue
const LILAC = "#D9C8FF";
const MINT = "#CFE8D4";
const PEACH = "#FBE0CF";
const SOFT_BLUE = "#D6EAF8";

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
    <div className="rounded-2xl p-5" style={{ background: bg }}>
      <div className="text-[11px] font-medium uppercase tracking-wider text-neutral-700/80">
        {label}
      </div>
      <div className="mt-2 text-[28px] font-semibold leading-none text-neutral-900">
        {value}
      </div>
    </div>
  );
}

export function SpeakEasyCaseStudy() {
  return (
    <div className="bg-white font-system text-neutral-900">
      {/* HERO — white */}
      <FadeInSection className="px-10 py-16 text-neutral-900" style={{ background: "#ffffff" }}>
        <div className="mx-auto max-w-3xl">
          <img
            src={speakLogo}
            alt="SpeakEasy logo"
            className="mb-8 h-16 w-auto"
          />
          <div className="text-[12px] font-medium text-neutral-500">
            Before we dive in — here's the
          </div>
          <h1 className="mt-2 text-[56px] font-semibold leading-[1.05] tracking-tight text-neutral-900">
            SpeakEasy <span className="inline-block">🌍</span>
          </h1>
          <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-neutral-700">
            An <span className="font-semibold text-neutral-900">AI language learning platform</span>{" "}
            helping users practice through structured courses, film & song-based lessons,
            community, and free conversation with{" "}
            <span className="font-semibold text-neutral-900">Renald, the AI mascot</span>.
          </p>

          <div className="mt-10 overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 shadow-xl">
            <img
              src={speakThumbnail}
              alt="SpeakEasy product screens showcase"
              className="h-auto w-full"
            />
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 text-[13px]">
            <div>
              <div className="text-neutral-500">My Role</div>
              <div className="mt-1 text-neutral-900">Jr. Product Manager & UX Researcher</div>
            </div>
            <div>
              <div className="text-neutral-500">Team</div>
              <div className="mt-1 text-neutral-900">Product · UI/UX · AI · Content · FE · BE</div>
            </div>
            <div>
              <div className="text-neutral-500">Company</div>
              <div className="mt-1 text-neutral-900">PT. LinkIT360, Jakarta</div>
            </div>
            <div>
              <div className="text-neutral-500">Status</div>
              <div className="mt-1 text-neutral-900">Phase 2 done · AI chat & video in progress</div>
            </div>
            <div>
              <div className="text-neutral-500">Languages</div>
              <div className="mt-1 text-neutral-900">±6 languages, more to come</div>
            </div>
            <div>
              <div className="text-neutral-500">Distribution</div>
              <div className="mt-1 text-neutral-900">3 international telco integrations</div>
            </div>
          </div>
          <div className="mt-8">
            <a
              href="https://speakeasy.mobi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-black/8 border border-neutral-300 px-5 py-2.5 text-[13px] font-semibold text-neutral-900 transition-all hover:bg-black/12"
            >
              Visit Product ↗ speakeasy.mobi
            </a>
          </div>
        </div>
      </FadeInSection>

      {/* PROBLEM */}
      <FadeInSection className="px-10 py-14">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>The Problem</SectionLabel>
          <h2 className="text-[36px] font-semibold leading-tight tracking-tight">
            Users memorize words —{" "}
            <span
              className="inline-block rounded-xl px-2 pb-1"
              style={{ background: LILAC, color: "#4B2EAE" }}
            >
              but freeze
            </span>{" "}
            when they have to speak.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-neutral-700">
            Many language apps help users complete lessons, but not feel confident in
            real conversation. The real question wasn't{" "}
            <em>"can users finish a lesson?"</em> It was:{" "}
            <span className="font-semibold text-neutral-900">
              can we help users feel comfortable enough to actually practice and speak?
            </span>
          </p>

          <div className="mt-8 rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
            <SectionLabel>What I Did</SectionLabel>
            <p className="text-[14px] leading-relaxed text-neutral-700">
              As a Jr. PM with a UX background, I reviewed the product through the eyes
              of a learner — what users see first, how they choose lessons, how they
              practice, and how AI can lower the fear of mistakes. A core part of my
              direction was framing{" "}
              <span className="font-semibold text-neutral-900">
                Renald not just as a mascot, but as a friendly AI learning companion
              </span>
              .
            </p>
          </div>
        </div>
      </FadeInSection>

      {/* PRODUCT DIRECTION */}
      <FadeInSection className="bg-neutral-50 px-10 py-14">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>Product Direction</SectionLabel>
          <h2 className="text-[28px] font-semibold leading-tight tracking-tight">
            One platform, multiple ways to learn.
          </h2>
          <p className="mt-2 text-[13px] text-neutral-600">
            Combining structure with the way language actually shows up in real life.
          </p>

          <div className="mt-6 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <div className="grid grid-cols-[1fr_2fr] bg-neutral-100 px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-600">
              <div>Feature</div>
              <div>Purpose</div>
            </div>
            {[
              ["Courses", "Structured language learning path"],
              ["Film-based learning", "Scenes, dialogue, and contextual phrases"],
              ["Song-based learning", "Listening, vocabulary, and pronunciation through music"],
              ["Community", "Encourage interaction and shared learning"],
              ["AI Chat / Video Call with Renald", "Talk freely about language learning"],
            ].map(([f, p]) => (
              <div
                key={f}
                className="grid grid-cols-[1fr_2fr] gap-3 border-t border-neutral-100 px-5 py-3.5 text-[13px] text-neutral-800"
              >
                <div className="font-medium">{f}</div>
                <div className="text-neutral-700">{p}</div>
              </div>
            ))}
          </div>
        </div>
      </FadeInSection>

      {/* RESEARCH / PRODUCT INSIGHTS */}
      <FadeInSection className="px-10 py-14">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>Research & Product Insights</SectionLabel>
          <h2 className="text-[28px] font-semibold leading-tight tracking-tight">
            Three insights that shaped the direction.
          </h2>

          <div className="mt-8 space-y-5">
            {/* Insight 1 */}
            <div className="rounded-2xl p-6" style={{ background: ACCENT }}>
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-neutral-900">
                Insight #1
              </div>
              <h3 className="mt-2 text-[18px] font-semibold leading-snug text-neutral-900">
                The AI mascot makes learning feel less intimidating.
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-neutral-800">
                Language learning can feel embarrassing — users fear saying the wrong
                thing. Letting them talk to Renald creates a safer space to practice
                without judgment. The experience shifts from{" "}
                <em>"I'm being tested"</em> to{" "}
                <span className="font-semibold">"I'm practicing with a friendly guide."</span>
              </p>
            </div>

            {/* Insight 2 */}
            <div className="rounded-2xl p-6" style={{ background: LILAC }}>
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-[#4B2EAE]">
                Insight #2
              </div>
              <h3 className="mt-2 text-[18px] font-semibold leading-snug text-neutral-900">
                Film & song-based learning makes language feel real.
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-neutral-800">
                Courses give structure, but film and song-based lessons show how
                language actually appears in real life. Users don't only want formal
                grammar —{" "}
                <span className="font-semibold">
                  they want to understand how people actually speak.
                </span>
              </p>
            </div>

            {/* Insight 3 */}
            <div className="rounded-2xl p-6" style={{ background: MINT }}>
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-[#1f5d36]">
                Insight #3
              </div>
              <h3 className="mt-2 text-[18px] font-semibold leading-snug text-neutral-900">
                Telco integration unlocks real market potential.
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-neutral-800">
                SpeakEasy already integrates with{" "}
                <span className="font-semibold">3 international telcos</span>, showing
                this isn't just a learning app — it's a B2B distribution play. That
                means scalability, market expansion, partnership readiness, telco-based
                acquisition, and localization opportunity baked into the product
                strategy.
              </p>
            </div>
          </div>
        </div>
      </FadeInSection>

      {/* KEY DECISIONS */}
      <FadeInSection className="bg-neutral-50 px-10 py-14">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>The Key Decisions</SectionLabel>
          <h2 className="text-[28px] font-semibold leading-tight tracking-tight">
            What we shipped, planned, and why.
          </h2>

          <div className="mt-6 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <div className="grid grid-cols-[1.6fr_0.9fr_2fr] bg-neutral-100 px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-600">
              <div>Decision</div>
              <div>Outcome</div>
              <div>Why</div>
            </div>
            {[
              ["Support ±6 languages", "✅ Shipped", "Gives users multiple learning options"],
              ["Add more languages over time", "🔜 Planned", "Supports expansion and localization"],
              ["Course-based learning", "✅ Shipped", "Provides a structured learning path"],
              ["Film & song-based learning", "✅ Shipped / Planned", "Makes learning more contextual and engaging"],
              ["Community feature", "✅ Shipped / Planned", "Encourages social learning"],
              ["Renald as AI mascot", "🚧 In progress", "Makes AI interaction feel friendlier"],
              ["3 international telco integrations", "✅ Shipped", "Supports distribution and business growth"],
            ].map(([d, o, w]) => (
              <div
                key={d}
                className="grid grid-cols-[1.6fr_0.9fr_2fr] gap-3 border-t border-neutral-100 px-5 py-4 text-[13px] text-neutral-800"
              >
                <div className="font-medium">{d}</div>
                <div className="text-neutral-700">{o}</div>
                <div className="text-neutral-600">{w}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl p-6" style={{ background: PEACH }}>
            <div className="text-[12px] font-semibold uppercase tracking-wider" style={{ color: SE_ORANGE }}>
              The Hardest Call
            </div>
            <p className="mt-3 text-[14px] leading-relaxed text-neutral-900">
              Positioning Renald as a real AI companion — not just a cute mascot —
              meant investing in chat and video call quality before adding more
              languages. We chose{" "}
              <span className="font-semibold">depth of practice over surface coverage.</span>
            </p>
          </div>
        </div>
      </FadeInSection>

      {/* WHAT SHIPPED */}
      <FadeInSection className="px-10 py-14">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>What Shipped</SectionLabel>
          <h2 className="text-[28px] font-semibold leading-tight tracking-tight">
            The product that's live today.
          </h2>

          <div className="mt-6 flex flex-wrap gap-2">
            <Pill bg={ACCENT}>±6 supported languages</Pill>
            <Pill bg={LILAC}>Course-based learning</Pill>
            <Pill bg={MINT}>Film & song-based learning</Pill>
            <Pill bg={PEACH}>Community feature</Pill>
            <Pill bg={SOFT_BLUE}>AI chat & video call with Renald</Pill>
            <Pill>3 international telco integrations</Pill>
            <Pill>Phase 2 completed</Pill>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-neutral-200 bg-white p-5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                Phase 2
              </div>
              <div className="mt-2 flex items-center gap-2 text-[15px] font-semibold text-neutral-900">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
                Completed
              </div>
            </div>
            <div className="rounded-2xl border border-neutral-200 bg-white p-5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                AI Chat & Video Call
              </div>
              <div className="mt-2 flex items-center gap-2 text-[15px] font-semibold text-neutral-900">
                <span className="inline-block h-2 w-2 rounded-full bg-amber-500" />
                Enhancement in progress
              </div>
            </div>
          </div>
        </div>
      </FadeInSection>

      {/* REFLECTION */}
      <FadeInSection className="px-10 py-16 text-white" style={{ background: SE_BLUE }}>
        <div className="mx-auto max-w-3xl">
          <div className="mb-3 text-[12px] font-medium text-white/60">
            Reflection ↘
          </div>
          <h2 className="text-[32px] font-semibold leading-tight tracking-tight">
            What I'd do differently — and what I learned.
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-6">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-white/60">
                What I'd do differently
              </div>
              <p className="mt-3 text-[14px] leading-relaxed text-white/90">
                I'd run research focused specifically on{" "}
                <span className="font-semibold text-white">speaking confidence</span>,
                not just lesson completion. For language learning, finishing a lesson
                doesn't always mean the user feels ready to speak — and that's the
                outcome that actually matters.
              </p>
            </div>
            <div className="rounded-2xl p-6 text-neutral-900" style={{ background: ACCENT }}>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-800">
                What I learned
              </div>
              <p className="mt-3 text-[14px] leading-relaxed">
                The biggest barrier in language learning isn't always difficulty —{" "}
                <span className="font-semibold">it's confidence.</span> SpeakEasy's
                strongest opportunity is using AI to create a safe space where users
                can practice without fear of being wrong.
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-12 text-center text-[12px] text-white/50"
          >
            — End of case study —
          </motion.div>
        </div>
      </FadeInSection>
    </div>
  );
}
