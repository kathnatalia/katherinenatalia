import { motion } from "framer-motion";
import gwsLogo from "@/assets/gws-logo.png";
import gwsThumbnail from "@/assets/gws-thumbnail.png";
import { FadeInSection } from "./FadeInSection";

const GWS_TEAL = "#22B5A4"; // GWS brand teal
const GWS_DEEP = "#0E6B62"; // deep teal
const GWS_ORANGE = "#F37021"; // CTA accent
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

export function GetWellSoonCaseStudy() {
  return (
    <div className="bg-white font-system text-neutral-900">
      {/* HERO — GWS teal */}
      <FadeInSection className="px-10 py-16 text-white" style={{ background: GWS_TEAL }}>
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 inline-flex items-center rounded-xl bg-white/10 px-4 py-3 backdrop-blur">
            <img src={gwsLogo} alt="Get Well Soon logo" className="h-10 w-auto" />
          </div>
          <div className="text-[12px] font-medium text-white/70">
            Before we dive in — here's the
          </div>
          <h1 className="mt-2 text-[56px] font-semibold leading-[1.05] tracking-tight">
            Get Well Soon <span className="inline-block">🩺</span>
          </h1>
          <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-white/90">
            An <span className="font-semibold text-white">online doctor consultation & digital health service</span>{" "}
            helping users get quick, trusted, and accessible medical support — designed
            around <span className="font-semibold text-white">trust-first UX.</span>
          </p>

          <div className="mt-10 overflow-hidden rounded-2xl border border-white/20 bg-white/10 shadow-xl">
            <img
              src={gwsThumbnail}
              alt="Get Well Soon product screens showcase"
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
              <div className="mt-1 text-white">Product · UI/UX · Business · Dev</div>
            </div>
            <div>
              <div className="text-white/60">Company</div>
              <div className="mt-1 text-white">PT. LinkIT360, Jakarta</div>
            </div>
            <div>
              <div className="text-white/60">Status</div>
              <div className="mt-1 text-white">Concept · service module in development</div>
            </div>
            <div className="col-span-2">
              <div className="text-white/60">Product Type</div>
              <div className="mt-1 text-white">Digital health service · online consultation platform</div>
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-3">
            <a
              href="https://stag.getwellsoonlaos.com/en/login"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 border border-white/30 px-5 py-2.5 text-[13px] font-semibold text-white transition-all hover:bg-white/25"
            >
              Visit Product ↗ Staging Portal
            </a>
            <span className="text-[12px] text-white/70">
              Login: <span className="font-semibold text-white">admin</span> · Password: <span className="font-semibold text-white">admin</span>
            </span>
          </div>
        </div>
      </FadeInSection>

      {/* PROBLEM */}
      <FadeInSection className="px-10 py-14">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>The Problem</SectionLabel>
          <h2 className="text-[36px] font-semibold leading-tight tracking-tight">
            Healthcare can feel intimidating —{" "}
            <span
              className="inline-block rounded-xl px-2 pb-1"
              style={{ background: MINT, color: GWS_DEEP }}
            >
              especially when you don't know where to start
            </span>
            .
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-neutral-700">
            The real problem wasn't <em>"can users consult a doctor online?"</em> It
            was:{" "}
            <span className="font-semibold text-neutral-900">
              can we make the path to getting help feel simple, safe, and trustworthy?
            </span>
          </p>

          <div className="mt-8 rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
            <SectionLabel>What I Did</SectionLabel>
            <p className="text-[14px] leading-relaxed text-neutral-700">
              As a Jr. PM with a UI/UX background, I framed the service from a journey
              perspective — how users discover it, understand what it offers, choose a
              consultation option, and move toward action. In healthcare, users need{" "}
              <span className="font-semibold text-neutral-900">
                clarity, reassurance, and trust
              </span>{" "}
              before they take action.
            </p>
          </div>
        </div>
      </FadeInSection>

      {/* PRODUCT DIRECTION */}
      <FadeInSection className="bg-neutral-50 px-10 py-14">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>Product Direction</SectionLabel>
          <h2 className="text-[28px] font-semibold leading-tight tracking-tight">
            A simple path from worry to support.
          </h2>
          <p className="mt-2 text-[13px] text-neutral-600">
            GWS is positioned as an online doctor consultation and digital health
            support service.
          </p>

          {/* Flow steps */}
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-5">
            {[
              ["1", "Choose service"],
              ["2", "Describe condition"],
              ["3", "Select method"],
              ["4", "Confirm details"],
              ["5", "Get support"],
            ].map(([n, label]) => (
              <div
                key={n}
                className="rounded-2xl border border-neutral-200 bg-white p-4 text-center"
              >
                <div
                  className="mx-auto flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-semibold text-white"
                  style={{ background: GWS_TEAL }}
                >
                  {n}
                </div>
                <div className="mt-2 text-[13px] font-medium text-neutral-900">
                  {label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <div className="grid grid-cols-2 bg-neutral-100 px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-600">
              <div>Trust Question</div>
              <div>Product Need</div>
            </div>
            {[
              ["Is this service official?", "Clear branding & service explanation"],
              ["Who will help me?", "Doctor / provider information"],
              ["What happens after I click?", "Simple step-by-step flow"],
              ["Is my data safe?", "Privacy & consent messaging"],
              ["How fast can I get help?", "Estimated response / appointment info"],
            ].map(([q, n]) => (
              <div
                key={q}
                className="grid grid-cols-2 gap-3 border-t border-neutral-100 px-5 py-3.5 text-[13px] text-neutral-800"
              >
                <div className="font-medium">{q}</div>
                <div className="text-neutral-700">{n}</div>
              </div>
            ))}
          </div>
        </div>
      </FadeInSection>

      {/* INSIGHTS */}
      <FadeInSection className="px-10 py-14">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>Research & Product Insights</SectionLabel>
          <h2 className="text-[28px] font-semibold leading-tight tracking-tight">
            Three insights that shaped the direction.
          </h2>

          <div className="mt-8 space-y-5">
            <div className="rounded-2xl p-6" style={{ background: MINT }}>
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider" style={{ color: GWS_DEEP }}>
                Insight #1
              </div>
              <h3 className="mt-2 text-[18px] font-semibold leading-snug text-neutral-900">
                Healthcare users need trust before action.
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-neutral-800">
                Users won't click consultation features if they don't understand who
                will help them, what happens next, or whether their data is safe.{" "}
                <span className="font-semibold">
                  Every trust question must have a clear product answer.
                </span>
              </p>
            </div>

            <div className="rounded-2xl p-6" style={{ background: SOFT_BLUE }}>
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-[#1e3a8a]">
                Insight #2
              </div>
              <h3 className="mt-2 text-[18px] font-semibold leading-snug text-neutral-900">
                The first screen should reduce anxiety — not sell.
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-neutral-800">
                For health products, the entry point shouldn't feel promotional. It
                should feel <span className="font-semibold">calm, helpful, and direct</span>{" "}
                — clear service name, simple explanation, "Consult Doctor" CTA, privacy
                reassurance, and a way to reach support.
              </p>
            </div>

            <div className="rounded-2xl p-6" style={{ background: PEACH }}>
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider" style={{ color: GWS_ORANGE }}>
                Insight #3
              </div>
              <h3 className="mt-2 text-[18px] font-semibold leading-snug text-neutral-900">
                The flow must be simple enough for stressed users.
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-neutral-800">
                Users may be sick, worried, or helping family members. The journey
                should avoid unnecessary decisions —{" "}
                <span className="font-semibold">
                  the product shouldn't make users think too hard before getting help.
                </span>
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
            What we recommended, and why.
          </h2>

          <div className="mt-6 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <div className="grid grid-cols-[1.6fr_0.9fr_2fr] bg-neutral-100 px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-600">
              <div>Decision</div>
              <div>Outcome</div>
              <div>Why</div>
            </div>
            {[
              ["Simplify service entry point", "💡 Recommended", "Users need fast understanding"],
              ["Use calm healthcare visual style", "💡 Recommended", "Builds trust and reduces anxiety"],
              ["Add clear consultation CTA", "💡 Recommended", "Main action must be obvious"],
              ["Include privacy reassurance", "💡 Recommended", "Health data requires trust"],
              ["Add support / contact access", "💡 Recommended", "Users may need help before consulting"],
              ["Reduce unnecessary steps", "💡 Recommended", "Healthcare users may be stressed or urgent"],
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
            <div className="text-[12px] font-semibold uppercase tracking-wider" style={{ color: GWS_ORANGE }}>
              The Hardest Call
            </div>
            <p className="mt-3 text-[14px] leading-relaxed text-neutral-900">
              Choosing a calm, trust-first visual direction over a louder, conversion-style
              entry point — even though loud designs usually drive higher click-through.{" "}
              <span className="font-semibold">
                In healthcare, the right click matters more than the most clicks.
              </span>
            </p>
          </div>
        </div>
      </FadeInSection>

      {/* WHAT SHIPPED / DEFINED */}
      <FadeInSection className="px-10 py-14">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>What's Shipped / Defined</SectionLabel>
          <h2 className="text-[28px] font-semibold leading-tight tracking-tight">
            The product as scoped today.
          </h2>

          <div className="mt-6 flex flex-wrap gap-2">
            <Pill bg={MINT}>Online doctor consultation</Pill>
            <Pill bg={SOFT_BLUE}>Healthcare service entry module</Pill>
            <Pill bg={ACCENT}>CTA-focused consultation flow</Pill>
            <Pill bg={LILAC}>Trust-first UX direction</Pill>
            <Pill bg={PEACH}>Privacy & support requirements</Pill>
            <Pill>Citizen/service platform integration</Pill>
          </div>
        </div>
      </FadeInSection>

      {/* REFLECTION */}
      <FadeInSection className="px-10 py-16 text-white" style={{ background: GWS_DEEP }}>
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
                I'd validate the flow with{" "}
                <span className="font-semibold text-white">different age groups</span> —
                not just young digital users, but also older users, caregivers, and
                first-time digital health users.
              </p>
            </div>
            <div className="rounded-2xl p-6 text-neutral-900" style={{ background: MINT }}>
              <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: GWS_DEEP }}>
                What I learned
              </div>
              <p className="mt-3 text-[14px] leading-relaxed">
                In healthcare UX, speed matters, but{" "}
                <span className="font-semibold">trust matters more.</span> Users need to
                feel that the product is safe before they feel ready to use it.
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
