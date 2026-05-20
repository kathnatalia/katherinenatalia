import { motion } from "framer-motion";
import bookLogo from "@/assets/booksnap-logo.png";
import bookThumbnail from "@/assets/booksnap-thumbnail.png";
import { FadeInSection } from "./FadeInSection";

const BS_GREEN = "#1F7A4D"; // BookSnap brand green
const BS_YELLOW = "#FFD93D"; // accent yellow from logo bookmark
const ACCENT = "#DCFB6C";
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

export function BookSnapCaseStudy() {
  return (
    <div className="bg-white font-system text-neutral-900">
      {/* HERO — BookSnap green */}
      <FadeInSection className="px-10 py-16 text-white" style={{ background: BS_GREEN }}>
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 inline-flex items-center rounded-xl bg-white px-4 py-3">
            <img src={bookLogo} alt="BookSnap logo" className="h-10 w-auto" />
          </div>
          <div className="text-[12px] font-medium text-white/70">
            Before we dive in — here's the
          </div>
          <h1 className="mt-2 text-[56px] font-semibold leading-[1.05] tracking-tight">
            BookSnap <span className="inline-block">📚</span>
          </h1>
          <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-white/90">
            An <span className="font-semibold text-white">AI book summary & deep reading companion</span>{" "}
            helping busy readers, students, and professionals understand books faster
            through summaries and conversational insights with{" "}
            <span className="font-semibold text-white">Ask.ai</span>.
          </p>

          <div className="mt-10 overflow-hidden rounded-2xl border border-white/20 bg-white/10 shadow-xl">
            <img
              src={bookThumbnail}
              alt="BookSnap product screens showcase"
              className="h-auto w-full"
            />
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 text-[13px]">
            <div>
              <div className="text-white/60">My Role</div>
              <div className="mt-1 text-white">Jr. Product Manager & UX Researcher</div>
            </div>
            <div>
              <div className="text-white/60">Team</div>
              <div className="mt-1 text-white">Product · UI/UX · AI · FE · BE</div>
            </div>
            <div>
              <div className="text-white/60">Company</div>
              <div className="mt-1 text-white">PT. LinkIT360, Jakarta</div>
            </div>
            <div>
              <div className="text-white/60">Status</div>
              <div className="mt-1 text-white">Web portal live · AI feature available</div>
            </div>
            <div>
              <div className="text-white/60">Content</div>
              <div className="mt-1 text-white">200+ book summaries</div>
            </div>
            <div>
              <div className="text-white/60">Business Model</div>
              <div className="mt-1 text-white">Freemium + 7-day Rp0 free trial</div>
            </div>
          </div>
          <div className="mt-8">
            <a
              href="https://booksnap.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/30 px-5 py-2.5 text-[13px] font-semibold text-white transition-all hover:bg-white/25"
            >
              Visit Product ↗ booksnap.ai
            </a>
          </div>
        </div>
      </FadeInSection>

      {/* PROBLEM */}
      <FadeInSection className="px-10 py-14">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>The Problem</SectionLabel>
          <h2 className="text-[36px] font-semibold leading-tight tracking-tight">
            People want to read more —{" "}
            <span
              className="inline-block rounded-xl px-2 pb-1"
              style={{ background: BS_YELLOW, color: "#5b4400" }}
            >
              but rarely finish
            </span>{" "}
            full books.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-neutral-700">
            Existing summary platforms help users get the main idea, but they often stop
            at passive reading. The real question wasn't{" "}
            <em>"can we summarize books faster?"</em> It was:{" "}
            <span className="font-semibold text-neutral-900">
              can we help users understand books more deeply, ask questions, and turn
              summaries into useful knowledge?
            </span>
          </p>

          <div className="mt-8 rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
            <SectionLabel>What I Did</SectionLabel>
            <p className="text-[14px] leading-relaxed text-neutral-700">
              As a Jr. PM with a UI/UX background, I helped define how the AI reading
              experience should feel useful, simple, and trustworthy — shaping the
              product around one idea:{" "}
              <span className="font-semibold text-neutral-900">
                users should be able to have a conversation with the book, not just
                read a static summary.
              </span>
            </p>
          </div>
        </div>
      </FadeInSection>

      {/* PRODUCT DIRECTION */}
      <FadeInSection className="bg-neutral-50 px-10 py-14">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>Product Direction</SectionLabel>
          <h2 className="text-[28px] font-semibold leading-tight tracking-tight">
            From a summary library to a reading companion.
          </h2>
          <p className="mt-2 text-[13px] text-neutral-600">
            BookSnap pairs 200+ summaries with Ask.ai — so users can explore each book
            conversationally.
          </p>

          <div className="mt-6 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <div className="grid grid-cols-[1fr_2fr] bg-neutral-100 px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-600">
              <div>Capability</div>
              <div>What users can do</div>
            </div>
            {[
              ["Ask key ideas", "Get the core thesis of any book in seconds"],
              ["Clarify confusing parts", "Re-explain dense ideas in simple language"],
              ["Request examples", "Ask for practical, real-world use cases"],
              ["Compare concepts", "Connect ideas across chapters or books"],
              ["Extract takeaways", "Pull actionable lessons for daily life"],
              ["Deeper insights", "Go beyond what the summary alone shows"],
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
                The strongest value isn't the summary — it's the conversation after.
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-neutral-800">
                Summaries help users understand a book quickly, but Ask.ai creates
                deeper value by letting users explore what matters to them personally.
                Instead of just reading <em>"this book is about productivity,"</em> they
                can ask{" "}
                <span className="font-semibold">
                  "how can I apply this to my daily work routine?"
                </span>
              </p>
            </div>

            {/* Insight 2 */}
            <div className="rounded-2xl p-6" style={{ background: LILAC }}>
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-[#4B2EAE]">
                Insight #2
              </div>
              <h3 className="mt-2 text-[18px] font-semibold leading-snug text-neutral-900">
                Freemium needs to show enough value before asking users to pay.
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-neutral-800">
                Free users access limited parts of the product, while premium unlocks
                the full experience. The Rp0 7-day trial matters because{" "}
                <span className="font-semibold">
                  it gives users time to experience the full product before paying
                </span>{" "}
                — reducing payment hesitation.
              </p>
            </div>

            {/* Insight 3 */}
            <div className="rounded-2xl p-6" style={{ background: MINT }}>
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-[#1f5d36]">
                Insight #3
              </div>
              <h3 className="mt-2 text-[18px] font-semibold leading-snug text-neutral-900">
                Ask.ai needs guidance — so users know what to ask.
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-neutral-800">
                Open-ended AI feels powerful but can also feel confusing. Starter
                prompts like <em>"Summarize the main idea,"</em>{" "}
                <em>"Give me 5 key takeaways,"</em> or{" "}
                <em>"Explain this book like I'm a beginner"</em> help users discover
                what Ask.ai can do.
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
              ["Provide 200+ book summaries", "✅ Shipped", "Gives users instant content value"],
              ["Add Ask.ai book assistant", "✅ Shipped", "Turns passive reading into interactive learning"],
              ["Use freemium model", "✅ Shipped", "Allows users to try before subscribing"],
              ["Add Rp0 7-day free trial", "✅ Shipped", "Reduces payment hesitation"],
              ["Limit free access to selected features", "✅ Shipped", "Creates clear premium upgrade path"],
              ["Add guided AI prompt suggestions", "💡 Recommended", "Helps users understand what Ask.ai can do"],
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
            <div className="text-[12px] font-semibold uppercase tracking-wider" style={{ color: "#a14a1f" }}>
              The Hardest Call
            </div>
            <p className="mt-3 text-[14px] leading-relaxed text-neutral-900">
              Going beyond a static summary library meant investing in Ask.ai before
              the market expected it — choosing{" "}
              <span className="font-semibold">
                conversational depth over a bigger content catalog.
              </span>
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
            <Pill bg={ACCENT}>200+ book summaries</Pill>
            <Pill bg={LILAC}>Ask.ai book assistant</Pill>
            <Pill bg={MINT}>Deep insight exploration</Pill>
            <Pill bg={PEACH}>Freemium access</Pill>
            <Pill bg={SOFT_BLUE}>Premium subscription</Pill>
            <Pill>Rp0 7-day free trial</Pill>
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
                Ask.ai Feature
              </div>
              <div className="mt-2 flex items-center gap-2 text-[15px] font-semibold text-neutral-900">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
                Available
              </div>
            </div>
          </div>
        </div>
      </FadeInSection>

      {/* REFLECTION */}
      <FadeInSection className="px-10 py-16 text-white" style={{ background: BS_GREEN }}>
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
                I'd test whether users understand how to use Ask.ai{" "}
                <span className="font-semibold text-white">without instructions</span>.
                AI features are powerful, but only if users know what kinds of
                questions they can ask.
              </p>
            </div>
            <div className="rounded-2xl p-6 text-neutral-900" style={{ background: BS_YELLOW }}>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-800">
                What I learned
              </div>
              <p className="mt-3 text-[14px] leading-relaxed">
                For AI reading products, speed is only the entry point. The deeper
                value comes when users feel like they can{" "}
                <span className="font-semibold">explore knowledge in their own way</span>{" "}
                — BookSnap shouldn't only help users read faster, it should help them
                think deeper.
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
