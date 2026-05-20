import { motion } from "framer-motion";
import kimeeLogo from "@/assets/kimee-logo.svg";
import kimeeThumbnail from "@/assets/kimee-thumbnail.png";
import { FadeInSection } from "./FadeInSection";

const KIMEE_BLUE = "#3c85f9"; // brand blue
const KIMEE_DEEP = "#164282"; // deep navy
const KIMEE_PINK = "#f48f91";
const KIMEE_YELLOW = "#fccb6b";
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

export function KimeeCaseStudy() {
  return (
    <div className="bg-white font-system text-neutral-900">
      {/* HERO — Kimee blue */}
      <FadeInSection className="px-10 py-16 text-white" style={{ background: KIMEE_BLUE }}>
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 inline-flex items-center rounded-xl bg-white px-4 py-3">
            <img src={kimeeLogo} alt="Kimee logo" className="h-10 w-auto" />
          </div>
          <div className="text-[12px] font-medium text-white/70">
            Before we dive in — here's the
          </div>
          <h1 className="mt-2 text-[56px] font-semibold leading-[1.05] tracking-tight">
            Kimee <span className="inline-block">🎓</span>
          </h1>
          <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-white/90">
            An <span className="font-semibold text-white">AI-powered educational platform for children</span>{" "}
            built around playful islands, mini-games, personalized daily paths, and
            parent-facing AI insights from{" "}
            <span className="font-semibold text-white">Sparky</span>.
          </p>

          <div className="mt-10 overflow-hidden rounded-2xl border border-white/20 bg-white/10 shadow-xl">
            <img
              src={kimeeThumbnail}
              alt="Kimee product screens showcase"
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
              <div className="mt-1 text-white">Product · UI/UX · Game · AI · FE · BE</div>
            </div>
            <div>
              <div className="text-white/60">Company</div>
              <div className="mt-1 text-white">PT. LinkIT360, Jakarta</div>
            </div>
            <div>
              <div className="text-white/60">Status</div>
              <div className="mt-1 text-white">PRD completed · Draft pending approval</div>
            </div>
            <div>
              <div className="text-white/60">Platform</div>
              <div className="mt-1 text-white">Responsive web · mobile, tablet, desktop</div>
            </div>
            <div>
              <div className="text-white/60">Target Users</div>
              <div className="mt-1 text-white">Children 3–8 · parents as account owners</div>
            </div>
            <div className="col-span-2">
              <div className="text-white/60">Business Model</div>
              <div className="mt-1 text-white">Freemium + monthly, 6-month, and annual plans</div>
            </div>
          </div>
          <div className="mt-8">
            <a
              href="https://item-zip-57000237.figma.site"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/30 px-5 py-2.5 text-[13px] font-semibold text-white transition-all hover:bg-white/25"
            >
              Visit Product ↗ Figma Prototype
            </a>
          </div>
        </div>
      </FadeInSection>

      {/* PROBLEM */}
      <FadeInSection className="px-10 py-14">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>The Problem</SectionLabel>
          <h2 className="text-[36px] font-semibold leading-tight tracking-tight">
            Kids' apps are usually too academic —{" "}
            <span
              className="inline-block rounded-xl px-2 pb-1"
              style={{ background: KIMEE_YELLOW, color: "#5b4400" }}
            >
              or too entertainment-heavy
            </span>
            .
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-neutral-700">
            The challenge wasn't <em>"can we make educational mini-games?"</em> It was:{" "}
            <span className="font-semibold text-neutral-900">
              can we create a learning experience children actually want to repeat,
              while giving parents confidence that screen time has real developmental
              value?
            </span>{" "}
            Kimee needed to balance fun, structure, personalization, and parental trust.
          </p>

          <div className="mt-8 rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
            <SectionLabel>What I Did</SectionLabel>
            <p className="text-[14px] leading-relaxed text-neutral-700">
              As a Jr. PM with 3 years of UI/UX design experience, I helped frame Kimee
              as both a child-facing learning experience and a parent-facing progress
              product — defining island progression, daily learning paths, Sparky's
              role, and a CMS that lets the product scale. The biggest PM challenge:
              making sure Kimee didn't become{" "}
              <span className="font-semibold text-neutral-900">"just another kids game."</span>
            </p>
          </div>
        </div>
      </FadeInSection>

      {/* PRODUCT DIRECTION — 5 ISLANDS */}
      <FadeInSection className="bg-neutral-50 px-10 py-14">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>Product Direction</SectionLabel>
          <h2 className="text-[28px] font-semibold leading-tight tracking-tight">
            5 islands. 5 core learning domains.
          </h2>
          <p className="mt-2 text-[13px] text-neutral-600">
            Each island is its own world — with a theme, skill area, mini-games, and
            star-based progression.
          </p>

          <div className="mt-6 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <div className="grid grid-cols-[1.1fr_1fr_1.6fr] bg-neutral-100 px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-600">
              <div>Island</div>
              <div>Domain</div>
              <div>Topics</div>
            </div>
            {[
              ["🌴 Jungle Adventure", "Math & Logic", "Counting, addition, subtraction, patterns"],
              ["📖 Storybook Land", "Literacy & Language", "Letters, phonics, word building, reading"],
              ["🎨 Artful Iceberg", "Creativity & Expression", "Colors, drawing, art, music & rhythm"],
              ["💙 Empathy Bay", "Social-Emotional Learning", "Emotions, empathy, self-awareness"],
              ["🧭 Discovery Cove", "Life Skills", "Routines, safety, healthy habits, problem solving"],
            ].map(([i, d, t]) => (
              <div
                key={i}
                className="grid grid-cols-[1.1fr_1fr_1.6fr] gap-3 border-t border-neutral-100 px-5 py-3.5 text-[13px] text-neutral-800"
              >
                <div className="font-medium">{i}</div>
                <div className="text-neutral-700">{d}</div>
                <div className="text-neutral-600">{t}</div>
              </div>
            ))}
          </div>

          {/* Age segments */}
          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              ["Beginner", "3–5 yrs", MINT],
              ["Intermediate", "6–7 yrs", SOFT_BLUE],
              ["Advanced", "8+ yrs", LILAC],
            ].map(([seg, age, bg]) => (
              <div key={seg} className="rounded-2xl p-5" style={{ background: bg }}>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-700">
                  {seg}
                </div>
                <div className="mt-2 text-[20px] font-semibold text-neutral-900">{age}</div>
              </div>
            ))}
          </div>
        </div>
      </FadeInSection>

      {/* INSIGHTS */}
      <FadeInSection className="px-10 py-14">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>Key Product Insights</SectionLabel>
          <h2 className="text-[28px] font-semibold leading-tight tracking-tight">
            Four insights that shaped the product.
          </h2>

          <div className="mt-8 space-y-5">
            <div className="rounded-2xl p-6" style={{ background: ACCENT }}>
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-neutral-900">
                Insight #1
              </div>
              <h3 className="mt-2 text-[18px] font-semibold leading-snug text-neutral-900">
                Kids need learning to feel like play, not homework.
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-neutral-800">
                Young children don't respond well to long instructions or formal flows.
                They need <span className="font-semibold">visual goals, short activities,
                clear rewards, simple progression, and immediate feedback.</span>
              </p>
            </div>

            <div className="rounded-2xl p-6" style={{ background: LILAC }}>
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-[#4B2EAE]">
                Insight #2
              </div>
              <h3 className="mt-2 text-[18px] font-semibold leading-snug text-neutral-900">
                Parents need proof that screen time is meaningful.
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-neutral-800">
                For kids, Kimee is a game. For parents, it must be a learning
                investment — so the parent view shows{" "}
                <span className="font-semibold">
                  activities completed, learning time, stars earned, island progress,
                  category scores, and AI learning reports.
                </span>
              </p>
            </div>

            <div className="rounded-2xl p-6" style={{ background: MINT }}>
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-[#1f5d36]">
                Insight #3
              </div>
              <h3 className="mt-2 text-[18px] font-semibold leading-snug text-neutral-900">
                Daily learning must be short, structured, and repeatable.
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-neutral-800">
                The AI-generated daily path is 3 activities — Watch & Learn,
                Interactive Fun, Quiz Time — at 6–7 min each. That's{" "}
                <span className="font-semibold">~18–21 minutes per day</span>, fitting
                inside Kimee's 10–60 min usage range.
              </p>
            </div>

            <div className="rounded-2xl p-6" style={{ background: SOFT_BLUE }}>
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider" style={{ color: KIMEE_DEEP }}>
                Insight #4
              </div>
              <h3 className="mt-2 text-[18px] font-semibold leading-snug text-neutral-900">
                Sparky should support parents — not replace teachers.
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-neutral-800">
                Sparky answers parent-facing questions like{" "}
                <em>"how is my child performing?"</em>,{" "}
                <em>"which areas need improvement?"</em>, or{" "}
                <em>"recommend activities for practice."</em> That positions Kimee as
                both a learning app for kids and a{" "}
                <span className="font-semibold">guidance tool for parents.</span>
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
            What we defined in the PRD, and why.
          </h2>

          <div className="mt-6 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <div className="grid grid-cols-[1.6fr_0.9fr_2fr] bg-neutral-100 px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-600">
              <div>Decision</div>
              <div>Outcome</div>
              <div>Why</div>
            </div>
            {[
              ["Use 5 learning islands", "📋 Defined", "Structures learning across early childhood domains"],
              ["Daily path of 3 activities", "📋 Defined", "Keeps sessions short and repeatable"],
              ["Stars, trophies, avatars, celebrations", "📋 Defined", "Gives kids motivation and visible progress"],
              ["Add Sparky AI assistant", "📋 Defined", "Helps parents understand performance & next steps"],
              ["Parent progress analytics", "📋 Defined", "Builds trust and shows educational value"],
              ["Freemium model", "📋 Defined", "Lets users try before subscribing"],
              ["Build CMS dashboard", "📋 Defined", "Enables scalable content, games & subscriptions"],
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

          {/* Subscription model */}
          <h3 className="mt-12 text-[20px] font-semibold tracking-tight text-neutral-900">
            Subscription Model
          </h3>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              ["Free", "Rp0", "1 child profile", "white"],
              ["Monthly", "Rp49,000", "per month", PEACH],
              ["6 Months", "Rp252,000", "semi-annual", MINT],
              ["Annual", "Rp420,000", "per year", KIMEE_YELLOW],
            ].map(([plan, price, billing, bg]) => (
              <div
                key={plan}
                className="rounded-2xl border border-neutral-200 p-5"
                style={{ background: bg }}
              >
                <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-700">
                  {plan}
                </div>
                <div className="mt-2 text-[20px] font-semibold text-neutral-900">{price}</div>
                <div className="text-[12px] text-neutral-600">{billing}</div>
              </div>
            ))}
          </div>
        </div>
      </FadeInSection>

      {/* SUCCESS METRICS */}
      <FadeInSection className="px-10 py-14">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>Success Metrics</SectionLabel>
          <h2 className="text-[28px] font-semibold leading-tight tracking-tight">
            What success looks like.
          </h2>

          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
            {[
              ["Daily Active Users", "500+", "in 3 months"],
              ["Avg Daily Session", "10+ min", "per child"],
              ["Activity Completion", ">70%", "rate"],
              ["Free → Paid", ">5%", "conversion"],
              ["Parent Engagement", ">40%", "weekly check-ins"],
              ["App Rating", "4.5★", "and above"],
              ["Monthly Churn", "<8%", "rate"],
            ].map(([label, value, sub]) => (
              <div
                key={label}
                className="rounded-2xl border border-neutral-200 bg-white p-5"
              >
                <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  {label}
                </div>
                <div className="mt-2 text-[24px] font-semibold leading-none text-neutral-900">
                  {value}
                </div>
                <div className="mt-1 text-[12px] text-neutral-500">{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </FadeInSection>

      {/* WHAT SHIPPED / DEFINED */}
      <FadeInSection className="bg-neutral-50 px-10 py-14">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>What's Defined in the PRD</SectionLabel>
          <h2 className="text-[28px] font-semibold leading-tight tracking-tight">
            The product as scoped today.
          </h2>

          <div className="mt-6 flex flex-wrap gap-2">
            <Pill bg={ACCENT}>5 learning islands</Pill>
            <Pill bg={LILAC}>Mini-games per island</Pill>
            <Pill bg={MINT}>AI-generated daily path</Pill>
            <Pill bg={PEACH}>7-day learning plan</Pill>
            <Pill bg={SOFT_BLUE}>Stars · trophies · avatars</Pill>
            <Pill bg={KIMEE_YELLOW}>Sparky AI assistant</Pill>
            <Pill>Parent analytics</Pill>
            <Pill>Freemium + paid subscription</Pill>
            <Pill>CMS dashboard</Pill>
          </div>
        </div>
      </FadeInSection>

      {/* REFLECTION */}
      <FadeInSection className="px-10 py-16 text-white" style={{ background: KIMEE_DEEP }}>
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
                I'd validate with{" "}
                <span className="font-semibold text-white">two separate research groups</span>:
                children testing whether games are fun and easy to complete, and parents
                testing whether progress reports, Sparky insights, and subscription
                value feel trustworthy enough to pay for.
              </p>
            </div>
            <div className="rounded-2xl p-6 text-neutral-900" style={{ background: KIMEE_YELLOW }}>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-800">
                What I learned
              </div>
              <p className="mt-3 text-[14px] leading-relaxed">
                A strong kids' learning product needs three layers:{" "}
                <span className="font-semibold">kids need fun</span> so they come back,{" "}
                <span className="font-semibold">parents need proof</span> so they trust
                it, and the <span className="font-semibold">business needs structure</span>{" "}
                so content, subscriptions, and analytics can scale.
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
