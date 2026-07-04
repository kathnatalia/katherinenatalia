import lullaLogo from "@/assets/lulladream-logo.png";
import { PALETTE } from "@/lib/palette";
import lullaThumbnail from "@/assets/lulladream-thumbnail.png";
import meffysLogo from "@/assets/meffys-awards-logo.png";
import {
  CaseStudy,
  Hero,
  Section,
  Note,
  Insight,
  InsightList,
  Quote,
  Table,
  Stat,
  StatGrid,
  Pill,
  Pills,
  StatusCards,
  Callout,
  Reflection,
  Em,
  Strong,
} from "./casework";

const ACCENT = PALETTE.green; // LullaDream brand purple
const TINT = "#C8B8E8";

export function LullaDreamCaseStudy() {
  return (
    <CaseStudy accent={ACCENT}>
      <Hero
        kicker="Case study · 2025 · Product & Research"
        logo={lullaLogo}
        title={
          <>
            LullaDream — bedtime stories <Em>in your own voice.</Em>
          </>
        }
        lead={
          <>
            An <Strong>AI bedtime story platform</Strong> helping busy parents give their children a
            meaningful, screen-free bedtime — through stories <Strong>narrated in their own voice</Strong>,
            even when they can't be there.
          </>
        }
        image={lullaThumbnail}
        imageAlt="LullaDream product screens showcase"
        imageTint={TINT}
        meta={[
          { label: "My Role", value: "Jr. Product Manager, Research Lead & UI Designer" },
          { label: "Team", value: "3 UI/UX Designers · I led the project" },
          { label: "Company", value: "PT. LinkIT360, Jakarta" },
          { label: "Status", value: "Web portal live · APK in testing" },
          {
            label: "Research",
            span: true,
            value:
              "Usability Testing via Maze (12 users, Jun 2025) · Pricing Research (5 respondents, Feb–Mar 2026)",
          },
        ]}
        link={{ href: "https://lulladream.ai", label: "Visit lulladream.ai" }}
      />

      {/* Recognition */}
      <Section eyebrow="Recognition">
        <div className="flex flex-col items-center gap-6 rounded-2xl border border-black/10 bg-white/55 p-7 md:flex-row md:gap-8 md:p-9">
          <img src={meffysLogo} alt="MEFFYS 2026 Awards logo" className="h-24 w-auto shrink-0 object-contain" />
          <div className="text-center md:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#1b1916]">
              🏆 Runner-up · 2nd Place
            </span>
            <h3 className="mt-3 text-[21px] font-semibold leading-tight tracking-tight text-[#1b1916]">
              MEFFYS 2026 Award — Content & Advertising
            </h3>
            <p className="mt-3 text-[14px] leading-[1.7] text-[#3c3a34]">
              LullaDream was named runner-up in the <Strong>MEFFYS 2026 Content & Advertising</Strong>{" "}
              category — an annual award by the <Strong>Mobile Ecosystem Forum</Strong> recognizing the
              most creative and innovative mobile content products, voted on by professionals across
              the global mobile ecosystem.
            </p>
          </div>
        </div>
      </Section>

      {/* Problem */}
      <Section
        eyebrow="The problem"
        title={
          <>
            Parents wanted bedtime routines — existing apps felt <Em>generic.</Em>
          </>
        }
        intro={
          <>
            No personalization, no familiar voice, no emotional connection. The real question wasn't{" "}
            <Em>"do parents want bedtime stories?"</Em> It was:{" "}
            <Strong>will they feel connected enough to make this a nightly habit — and pay for it?</Strong>
          </>
        }
      >
        <Note label="What I did">
          I personally designed the UT scenarios, moderated all Maze sessions, led synthesis, and
          defined the improvement backlog. My 3 designers observed sessions and captured notes.{" "}
          <Strong>I made the final call on what shipped, what got cut, and what moved to v2.</Strong>
        </Note>
      </Section>

      {/* Research findings */}
      <Section
        eyebrow="Research findings"
        title="Usability testing"
        intro="12 parents & caregivers · ages 25–40 · urban Java & Bali"
        alt
      >
        <Table
          cols="1.6fr 1fr 1fr 1fr"
          head={["Feature", "Success", "Drop-off", "Misclick"]}
          rows={[
            ["Voice Cloning", "100%", "0%", "42.6%"],
            ["Story Generator", "100%", "0%", "14.3%"],
            ["Voice Template", "100%", "0%", "27.3%"],
          ]}
        />
        <p className="mt-5 text-[14.5px] leading-[1.7] text-[#3c3a34]">
          All flows completed. But the <Strong>misclick rates told the real story</Strong> — users
          were exploring, not navigating. Three insights shaped every major decision after this.
        </p>

        <div className="mt-8">
          <InsightList>
            <Insight n={1} title="The free trial is the highest-stakes moment in the product.">
              Free trial sessions averaged <Strong>178.6s</Strong> — users were genuinely exploring.
              But they kept tapping story card thumbnails that weren't fully interactive. A failed
              first tap in a free trial breaks trust before any value is felt.{" "}
              <Strong>Flagged high priority. Fixed before beta.</Strong>
            </Insight>
            <Insight n={2} title="Voice cloning triggered an emotional trust question.">
              <Quote>
                "The voice sounds like me, but I'm not sure it feels like me. My kids know the difference."
              </Quote>
              <p className="mt-4">
                Users weren't questioning the tech — they were questioning whether AI could carry
                emotional weight. We were framing voice cloning as a feature. They needed it framed as{" "}
                <Strong>a way to stay present for your child</Strong>. A separate user asked where their
                voice recording goes and whether they could delete it. We had no consent flag at that
                point. <Strong>Added pre-beta.</Strong>
              </p>
            </Insight>
            <Insight n={3} title="Users wanted to bring their own stories.">
              <Quote>"What if I could put in my own family story? The one my mom used to tell me?"</Quote>
              <p className="mt-4">
                High demand, real signal — but too complex for v1 scope.{" "}
                <Strong>Validated and backlogged for v2.</Strong>
              </p>
            </Insight>
          </InsightList>
        </div>
      </Section>

      {/* Pricing research */}
      <Section eyebrow="Pricing research" title="5 respondents · Feb–Mar 2026">
        <blockquote className="text-[19px] font-medium leading-relaxed text-[#1b1916]">
          "I want to try the story generator first. If my daughter loves it, then I'll subscribe."
        </blockquote>
        <p className="mt-6 text-[14.5px] leading-[1.7] text-[#3c3a34]">
          Users liked the concept but needed to <Strong>experience value before paying</Strong>. The AI
          Story Generator was the #1 pull feature — and it was behind the paywall.
        </p>
        <div className="mt-8">
          <StatGrid cols={2}>
            <Stat label="Expected price" value="Rp30–50K" />
            <Stat label="Acceptable" value="Rp29–49K" />
            <Stat label="Launch price" value="Rp39–49K" />
            <Stat label="Top plans" value="Monthly + Family" />
          </StatGrid>
        </div>
      </Section>

      {/* Key decisions */}
      <Section eyebrow="The key decisions" title="What we shipped, cut, and pushed to v2." alt>
        <Table
          cols="1.6fr 0.7fr 2fr"
          head={["Decision", "Outcome", "Why"]}
          rows={[
            ["Full card tap interaction", "✅ Pre-beta", "First failed tap in free trial costs conversion"],
            ["Privacy consent for voice data", "✅ Pre-beta", "Non-negotiable trust signal before launch"],
            ["7-day full-access free trial", "✅ Recommended", "Partial trial creates doubt — users need the 'aha moment'"],
            ["AI Story Generator in trial", "✅ 1 attempt", "Strongest pull feature — locking it killed motivation"],
            ["Custom story input", "🔜 v2", "High demand — scoped out due to AI pipeline complexity"],
            ["Childlike voice options", "🔜 v2", "Non-urgent per UT data — adult voices first"],
          ]}
        />
        <Callout label="The hardest call">
          The AI Story Generator was our most-wanted feature — obvious to lock behind premium. But
          research showed users hesitated because they couldn't prove value to themselves first. I
          recommended one free attempt. <Strong>Value before paywall.</Strong>
        </Callout>
      </Section>

      {/* What shipped */}
      <Section eyebrow="What shipped" title="The product that went live.">
        <Pills>
          <Pill>AI Bedtime Story Library</Pill>
          <Pill>AI Story Generator</Pill>
          <Pill>Voice Cloning</Pill>
          <Pill>Voice Template Library</Pill>
          <Pill>7-day Full-Access Trial</Pill>
          <Pill>Monthly · Family · Annual</Pill>
          <Pill>Rp39K–49K / month</Pill>
        </Pills>
        <div className="mt-6">
          <StatusCards
            items={[
              { label: "Web Portal", state: "Live", live: true },
              { label: "Android APK", state: "In Testing" },
            ]}
          />
        </div>
      </Section>

      <Reflection
        different={
          <>
            Our research skewed heavily toward mothers. The emotional framing —{" "}
            <Em>"stay present for your child"</Em> — was shaped almost entirely
            by that group. Whether fathers respond to the same hook is something we answered with
            assumption, not data. I'd fix that in the next research round.
          </>
        }
        learned={
          <>
            A paywall that appears before the user's "aha moment" doesn't just lose the conversion — it
            creates doubt about a product they might have loved. As PM, my job isn't just deciding what
            ships. It's deciding when <Em>trust has been earned</Em> enough to ask someone to pay.
          </>
        }
      />
    </CaseStudy>
  );
}
