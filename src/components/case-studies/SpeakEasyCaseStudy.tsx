import speakLogo from "@/assets/speakeasy-logo.png";
import { PALETTE } from "@/lib/palette";
import speakThumbnail from "@/assets/speakeasy-thumbnail.png";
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
  StatusCards,
  Callout,
  Reflection,
  Em,
  Strong,
} from "./casework";

const ACCENT = PALETTE.pink; // SpeakEasy lavender
const TINT = "#E7E2FB";

export function SpeakEasyCaseStudy() {
  return (
    <CaseStudy accent={ACCENT}>
      <Hero
        kicker="Case study · 2025 · Product & UX"
        logo={speakLogo}
        title={
          <>
            SpeakEasy — practice speaking <Em>without the fear.</Em>
          </>
        }
        lead={
          <>
            An <Strong>AI language learning platform</Strong> helping users practice through
            structured courses, film & song-based lessons, community, and free conversation with{" "}
            <Strong>Renald, the AI mascot</Strong>.
          </>
        }
        image={speakThumbnail}
        imageAlt="SpeakEasy product screens showcase"
        imageTint={TINT}
        meta={[
          { label: "My Role", value: "Jr. Product Manager, UX Researcher & UI Designer" },
          { label: "Team", value: "Product · UI/UX · AI · Content · FE · BE" },
          { label: "Company", value: "PT. LinkIT360, Jakarta" },
          { label: "Status", value: "Phase 2 done · AI chat & video in progress" },
          { label: "Languages", value: "±6 languages, more to come" },
          { label: "Distribution", value: "3 international telco integrations" },
        ]}
        link={{ href: "https://speakeasy.mobi", label: "Visit speakeasy.mobi" }}
      />

      <Section
        eyebrow="The problem"
        title={
          <>
            Users memorize words — but <Em>freeze</Em> when they have to speak.
          </>
        }
        intro={
          <>
            Many language apps help users complete lessons, but not feel confident in real
            conversation. The real question wasn't <Em>"can users finish a lesson?"</Em> It was:{" "}
            <Strong>can we help users feel comfortable enough to actually practice and speak?</Strong>
          </>
        }
      >
        <Note label="What I did">
          As a Jr. PM with a UX background, I reviewed the product through the eyes of a learner —
          what users see first, how they choose lessons, how they practice, and how AI can lower the
          fear of mistakes. A core part of my direction was framing{" "}
          <Strong>Renald not just as a mascot, but as a friendly AI learning companion</Strong>.
        </Note>
      </Section>

      <Section
        eyebrow="Product direction"
        title="One platform, multiple ways to learn."
        intro="Combining structure with the way language actually shows up in real life."
        alt
      >
        <Table
          cols="1fr 2fr"
          head={["Feature", "Purpose"]}
          rows={[
            ["Courses", "Structured language learning path"],
            ["Film-based learning", "Scenes, dialogue, and contextual phrases"],
            ["Song-based learning", "Listening, vocabulary, and pronunciation through music"],
            ["Community", "Encourage interaction and shared learning"],
            ["AI Chat / Video Call with Renald", "Talk freely about language learning"],
          ]}
        />
      </Section>

      <Section eyebrow="Research & product insights" title="Three insights that shaped the direction.">
        <InsightList>
          <Insight n={1} title="The AI mascot makes learning feel less intimidating.">
            Language learning can feel embarrassing — users fear saying the wrong thing. Letting them
            talk to Renald creates a safer space to practice without judgment. The experience shifts
            from <Em>"I'm being tested"</Em> to{" "}
            <Strong>"I'm practicing with a friendly guide."</Strong>
          </Insight>
          <Insight n={2} title="Film & song-based learning makes language feel real.">
            Courses give structure, but film and song-based lessons show how language actually appears
            in real life. Users don't only want formal grammar —{" "}
            <Strong>they want to understand how people actually speak.</Strong>
          </Insight>
          <Insight n={3} title="Telco integration unlocks real market potential.">
            SpeakEasy already integrates with <Strong>3 international telcos</Strong>, showing this
            isn't just a learning app — it's a B2B distribution play. That means scalability, market
            expansion, partnership readiness, telco-based acquisition, and localization opportunity
            baked into the product strategy.
          </Insight>
        </InsightList>
      </Section>

      <Section eyebrow="The key decisions" title="What we shipped, planned, and why." alt>
        <Table
          cols="1.6fr 0.9fr 2fr"
          head={["Decision", "Outcome", "Why"]}
          rows={[
            ["Support ±6 languages", "✅ Shipped", "Gives users multiple learning options"],
            ["Add more languages over time", "🔜 Planned", "Supports expansion and localization"],
            ["Course-based learning", "✅ Shipped", "Provides a structured learning path"],
            ["Film & song-based learning", "✅ Shipped / Planned", "Makes learning more contextual and engaging"],
            ["Community feature", "✅ Shipped / Planned", "Encourages social learning"],
            ["Renald as AI mascot", "🚧 In progress", "Makes AI interaction feel friendlier"],
            ["3 international telco integrations", "✅ Shipped", "Supports distribution and business growth"],
          ]}
        />
        <Callout label="The hardest call">
          Positioning Renald as a real AI companion — not just a cute mascot — meant investing in chat
          and video call quality before adding more languages. We chose{" "}
          <Strong>depth of practice over surface coverage.</Strong>
        </Callout>
      </Section>

      <Section eyebrow="What shipped" title="The product that's live today.">
        <Pills>
          <Pill>±6 supported languages</Pill>
          <Pill>Course-based learning</Pill>
          <Pill>Film & song-based learning</Pill>
          <Pill>Community feature</Pill>
          <Pill>AI chat & video call with Renald</Pill>
          <Pill>3 international telco integrations</Pill>
          <Pill>Phase 2 completed</Pill>
        </Pills>
        <div className="mt-6">
          <StatusCards
            items={[
              { label: "Phase 2", state: "Completed", live: true },
              { label: "AI Chat & Video Call", state: "Enhancement in progress" },
            ]}
          />
        </div>
      </Section>

      <Reflection
        different={
          <>
            I'd run research focused specifically on <Em>speaking confidence</Em>, not just
            lesson completion. For language learning, finishing a lesson doesn't always mean the user
            feels ready to speak — and that's the outcome that actually matters.
          </>
        }
        learned={
          <>
            The biggest barrier in language learning isn't always difficulty — it's confidence.
            SpeakEasy's strongest opportunity is using AI to create <Em>a safe space</Em> where users can
            practice without fear of being wrong.
          </>
        }
      />
    </CaseStudy>
  );
}
