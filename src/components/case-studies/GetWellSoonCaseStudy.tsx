import gwsLogo from "@/assets/gws-logo.png";
import { PALETTE } from "@/lib/palette";
import gwsThumbnail from "@/assets/gws-thumbnail.png";
import {
  CaseStudy,
  Hero,
  Section,
  Note,
  Insight,
  InsightList,
  Table,
  Pill,
  Pills,
  Callout,
  Reflection,
  Em,
  Strong,
} from "./casework";

const ACCENT = PALETTE.yellow; // GWS brand teal
const TINT = "#CDEDE8";

const STEPS = [
  ["1", "Choose service"],
  ["2", "Describe condition"],
  ["3", "Select method"],
  ["4", "Confirm details"],
  ["5", "Get support"],
];

export function GetWellSoonCaseStudy() {
  return (
    <CaseStudy accent={ACCENT}>
      <Hero
        kicker="Case study · 2025 · PM & UX Research"
        logo={gwsLogo}
        title={
          <>
            Get Well Soon — making the first step <Em>feel safe.</Em>
          </>
        }
        lead={
          <>
            An <Strong>online doctor consultation & digital health service</Strong> helping users get
            quick, trusted, and accessible medical support — designed around{" "}
            <Strong>trust-first UX.</Strong>
          </>
        }
        image={gwsThumbnail}
        imageAlt="Get Well Soon product screens showcase"
        imageTint={TINT}
        meta={[
          { label: "My Role", value: "Jr. Product Manager, UX Researcher & UI Designer" },
          { label: "Team", value: "Product · UI/UX · Business · Dev" },
          { label: "Company", value: "PT. LinkIT360, Jakarta" },
          { label: "Status", value: "Concept · service module in development" },
          { label: "Product Type", span: true, value: "Digital health service · online consultation platform" },
        ]}
        link={{ href: "https://stag.getwellsoonlaos.com/en/login", label: "View staging portal" }}
        note={
          <>
            Login: <span className="font-semibold text-[#56524a]">admin</span> · Password:{" "}
            <span className="font-semibold text-[#56524a]">admin</span>
          </>
        }
      />

      <Section
        eyebrow="The problem"
        title={
          <>
            Healthcare can feel intimidating — especially when you don't know{" "}
            <Em>where to start.</Em>
          </>
        }
        intro={
          <>
            The real problem wasn't <Em>"can users consult a doctor online?"</Em> It was:{" "}
            <Strong>can we make the path to getting help feel simple, safe, and trustworthy?</Strong>
          </>
        }
      >
        <Note label="What I did">
          As a Jr. PM with a UI/UX background, I framed the service from a journey perspective — how
          users discover it, understand what it offers, choose a consultation option, and move toward
          action. In healthcare, users need{" "}
          <Strong>clarity, reassurance, and trust</Strong> before they take action.
        </Note>
      </Section>

      <Section
        eyebrow="Product direction"
        title="A simple path from worry to support."
        intro="GWS is positioned as an online doctor consultation and digital health support service."
        alt
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {STEPS.map(([n, label]) => (
            <div key={n} className="rounded-2xl border border-black/12 bg-white/55 p-4 text-center">
              <div
                className="mx-auto flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-semibold text-white"
                style={{ background: ACCENT }}
              >
                {n}
              </div>
              <div className="mt-2 text-[13px] font-medium text-[#1b1916]">{label}</div>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Table
            cols="1fr 1fr"
            head={["Trust question", "Product need"]}
            rows={[
              ["Is this service official?", "Clear branding & service explanation"],
              ["Who will help me?", "Doctor / provider information"],
              ["What happens after I click?", "Simple step-by-step flow"],
              ["Is my data safe?", "Privacy & consent messaging"],
              ["How fast can I get help?", "Estimated response / appointment info"],
            ]}
          />
        </div>
      </Section>

      <Section eyebrow="Research & product insights" title="Three insights that shaped the direction.">
        <InsightList>
          <Insight n={1} title="Healthcare users need trust before action.">
            Users won't click consultation features if they don't understand who will help them, what
            happens next, or whether their data is safe.{" "}
            <Strong>Every trust question must have a clear product answer.</Strong>
          </Insight>
          <Insight n={2} title="The first screen should reduce anxiety — not sell.">
            For health products, the entry point shouldn't feel promotional. It should feel{" "}
            <Strong>calm, helpful, and direct</Strong> — clear service name, simple explanation,
            "Consult Doctor" CTA, privacy reassurance, and a way to reach support.
          </Insight>
          <Insight n={3} title="The flow must be simple enough for stressed users.">
            Users may be sick, worried, or helping family members. The journey should avoid
            unnecessary decisions —{" "}
            <Strong>the product shouldn't make users think too hard before getting help.</Strong>
          </Insight>
        </InsightList>
      </Section>

      <Section eyebrow="The key decisions" title="What we recommended, and why." alt>
        <Table
          cols="1.6fr 0.9fr 2fr"
          head={["Decision", "Outcome", "Why"]}
          rows={[
            ["Simplify service entry point", "💡 Recommended", "Users need fast understanding"],
            ["Use calm healthcare visual style", "💡 Recommended", "Builds trust and reduces anxiety"],
            ["Add clear consultation CTA", "💡 Recommended", "Main action must be obvious"],
            ["Include privacy reassurance", "💡 Recommended", "Health data requires trust"],
            ["Add support / contact access", "💡 Recommended", "Users may need help before consulting"],
            ["Reduce unnecessary steps", "💡 Recommended", "Healthcare users may be stressed or urgent"],
          ]}
        />
        <Callout label="The hardest call">
          Choosing a calm, trust-first visual direction over a louder, conversion-style entry point —
          even though loud designs usually drive higher click-through.{" "}
          <Strong>In healthcare, the right click matters more than the most clicks.</Strong>
        </Callout>
      </Section>

      <Section eyebrow="What's shipped / defined" title="The product as scoped today.">
        <Pills>
          <Pill>Online doctor consultation</Pill>
          <Pill>Healthcare service entry module</Pill>
          <Pill>CTA-focused consultation flow</Pill>
          <Pill>Trust-first UX direction</Pill>
          <Pill>Privacy & support requirements</Pill>
          <Pill>Citizen/service platform integration</Pill>
        </Pills>
      </Section>

      <Reflection
        different={
          <>
            I'd validate the flow with <Em>different age groups</Em> — not just young digital
            users, but also older users, caregivers, and first-time digital health users.
          </>
        }
        learned={
          <>
            In healthcare UX, speed matters, but <Em>trust matters more.</Em> Users need to
            feel that the product is safe before they feel ready to use it.
          </>
        }
      />
    </CaseStudy>
  );
}
