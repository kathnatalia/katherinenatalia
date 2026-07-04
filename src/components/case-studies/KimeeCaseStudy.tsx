import kimeeLogo from "@/assets/kimee-logo.svg";
import { PALETTE } from "@/lib/palette";
import kimeeThumbnail from "@/assets/kimee-thumbnail.png";
import {
  CaseStudy,
  Hero,
  Section,
  Note,
  Insight,
  InsightList,
  Table,
  Stat,
  StatGrid,
  Pill,
  Pills,
  Reflection,
  Em,
  Strong,
} from "./casework";

const ACCENT = PALETTE.blue; // Kimee brand blue
const TINT = "#D5E5FD";

export function KimeeCaseStudy() {
  return (
    <CaseStudy accent={ACCENT}>
      <Hero
        kicker="Case study · 2026 · Product & UX"
        logo={kimeeLogo}
        title={
          <>
            Kimee — learning that feels like <Em>play.</Em>
          </>
        }
        lead={
          <>
            An <Strong>AI-powered educational platform for children</Strong> built around playful
            islands, mini-games, personalized daily paths, and parent-facing AI insights from{" "}
            <Strong>Sparky</Strong>.
          </>
        }
        image={kimeeThumbnail}
        imageAlt="Kimee product screens showcase"
        imageTint={TINT}
        meta={[
          { label: "My Role", value: "Jr. Product Manager, UX Researcher & UI Designer" },
          { label: "Team", value: "Product · UI/UX · Game · AI · FE · BE" },
          { label: "Company", value: "PT. LinkIT360, Jakarta" },
          { label: "Status", value: "PRD completed · Draft pending approval" },
          { label: "Platform", value: "Responsive web · mobile, tablet, desktop" },
          { label: "Target Users", value: "Children 3–8 · parents as account owners" },
          { label: "Business Model", span: true, value: "Freemium + monthly, 6-month, and annual plans" },
        ]}
        link={{ href: "https://item-zip-57000237.figma.site", label: "View Figma prototype" }}
      />

      <Section
        eyebrow="The problem"
        title={
          <>
            Kids' apps are usually too academic — or too <Em>entertainment-heavy.</Em>
          </>
        }
        intro={
          <>
            The challenge wasn't <Em>"can we make educational mini-games?"</Em> It was:{" "}
            <Strong>
              can we create a learning experience children actually want to repeat, while giving
              parents confidence that screen time has real developmental value?
            </Strong>{" "}
            Kimee needed to balance fun, structure, personalization, and parental trust.
          </>
        }
      >
        <Note label="What I did">
          As a Jr. PM with 3 years of UI/UX design experience, I helped frame Kimee as both a
          child-facing learning experience and a parent-facing progress product — defining island
          progression, daily learning paths, Sparky's role, and a CMS that lets the product scale. The
          biggest PM challenge: making sure Kimee didn't become{" "}
          <Strong>"just another kids game."</Strong>
        </Note>
      </Section>

      <Section
        eyebrow="Product direction"
        title="5 islands. 5 core learning domains."
        intro="Each island is its own world — with a theme, skill area, mini-games, and star-based progression."
        alt
      >
        <Table
          cols="1.1fr 1fr 1.6fr"
          head={["Island", "Domain", "Topics"]}
          rows={[
            ["🌴 Jungle Adventure", "Math & Logic", "Counting, addition, subtraction, patterns"],
            ["📖 Storybook Land", "Literacy & Language", "Letters, phonics, word building, reading"],
            ["🎨 Artful Iceberg", "Creativity & Expression", "Colors, drawing, art, music & rhythm"],
            ["💙 Empathy Bay", "Social-Emotional Learning", "Emotions, empathy, self-awareness"],
            ["🧭 Discovery Cove", "Life Skills", "Routines, safety, healthy habits, problem solving"],
          ]}
        />
        <div className="mt-6">
          <StatGrid cols={3}>
            <Stat label="Beginner" value="3–5 yrs" />
            <Stat label="Intermediate" value="6–7 yrs" />
            <Stat label="Advanced" value="8+ yrs" />
          </StatGrid>
        </div>
      </Section>

      <Section eyebrow="Key product insights" title="Four insights that shaped the product.">
        <InsightList>
          <Insight n={1} title="Kids need learning to feel like play, not homework.">
            Young children don't respond well to long instructions or formal flows. They need{" "}
            <Strong>visual goals, short activities, clear rewards, simple progression, and immediate feedback.</Strong>
          </Insight>
          <Insight n={2} title="Parents need proof that screen time is meaningful.">
            For kids, Kimee is a game. For parents, it must be a learning investment — so the parent
            view shows{" "}
            <Strong>
              activities completed, learning time, stars earned, island progress, category scores, and
              AI learning reports.
            </Strong>
          </Insight>
          <Insight n={3} title="Daily learning must be short, structured, and repeatable.">
            The AI-generated daily path is 3 activities — Watch & Learn, Interactive Fun, Quiz Time —
            at 6–7 min each. That's <Strong>~18–21 minutes per day</Strong>, fitting inside Kimee's
            10–60 min usage range.
          </Insight>
          <Insight n={4} title="Sparky should support parents — not replace teachers.">
            Sparky answers parent-facing questions like <Em>"how is my child performing?"</Em>,{" "}
            <Em>"which areas need improvement?"</Em>, or <Em>"recommend activities for practice."</Em>{" "}
            That positions Kimee as both a learning app for kids and a{" "}
            <Strong>guidance tool for parents.</Strong>
          </Insight>
        </InsightList>
      </Section>

      <Section eyebrow="The key decisions" title="What we defined in the PRD, and why." alt>
        <Table
          cols="1.6fr 0.9fr 2fr"
          head={["Decision", "Outcome", "Why"]}
          rows={[
            ["Use 5 learning islands", "📋 Defined", "Structures learning across early childhood domains"],
            ["Daily path of 3 activities", "📋 Defined", "Keeps sessions short and repeatable"],
            ["Stars, trophies, avatars, celebrations", "📋 Defined", "Gives kids motivation and visible progress"],
            ["Add Sparky AI assistant", "📋 Defined", "Helps parents understand performance & next steps"],
            ["Parent progress analytics", "📋 Defined", "Builds trust and shows educational value"],
            ["Freemium model", "📋 Defined", "Lets users try before subscribing"],
            ["Build CMS dashboard", "📋 Defined", "Enables scalable content, games & subscriptions"],
          ]}
        />
        <h3 className="mt-12 text-[20px] font-semibold tracking-tight text-[#1b1916]">
          Subscription model
        </h3>
        <div className="mt-4">
          <StatGrid cols={4}>
            <Stat label="Free" value="Rp0" sub="1 child profile" />
            <Stat label="Monthly" value="Rp49,000" sub="per month" />
            <Stat label="6 Months" value="Rp252,000" sub="semi-annual" />
            <Stat label="Annual" value="Rp420,000" sub="per year" />
          </StatGrid>
        </div>
      </Section>

      <Section eyebrow="Success metrics" title="What success looks like.">
        <StatGrid cols={3}>
          <Stat label="Daily Active Users" value="500+" sub="in 3 months" />
          <Stat label="Avg Daily Session" value="10+ min" sub="per child" />
          <Stat label="Activity Completion" value=">70%" sub="rate" />
          <Stat label="Free → Paid" value=">5%" sub="conversion" />
          <Stat label="Parent Engagement" value=">40%" sub="weekly check-ins" />
          <Stat label="App Rating" value="4.5★" sub="and above" />
          <Stat label="Monthly Churn" value="<8%" sub="rate" />
        </StatGrid>
      </Section>

      <Section eyebrow="What's defined in the PRD" title="The product as scoped today." alt>
        <Pills>
          <Pill>5 learning islands</Pill>
          <Pill>Mini-games per island</Pill>
          <Pill>AI-generated daily path</Pill>
          <Pill>7-day learning plan</Pill>
          <Pill>Stars · trophies · avatars</Pill>
          <Pill>Sparky AI assistant</Pill>
          <Pill>Parent analytics</Pill>
          <Pill>Freemium + paid subscription</Pill>
          <Pill>CMS dashboard</Pill>
        </Pills>
      </Section>

      <Reflection
        different={
          <>
            I'd validate with <Em>two separate research groups</Em>: children testing whether
            games are fun and easy to complete, and parents testing whether progress reports, Sparky
            insights, and subscription value feel trustworthy enough to pay for.
          </>
        }
        learned={
          <>
            A strong kids' learning product needs three layers: <Em>kids need fun</Em> so they
            come back, <Em>parents need proof</Em> so they trust it, and the{" "}
            <Em>business needs structure</Em> so content, subscriptions, and analytics can
            scale.
          </>
        }
      />
    </CaseStudy>
  );
}
