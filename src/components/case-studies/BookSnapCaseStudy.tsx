import bookLogo from "@/assets/booksnap-logo.png";
import { PALETTE } from "@/lib/palette";
import bookThumbnail from "@/assets/booksnap-detail.png";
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

const ACCENT = PALETTE.orange; // BookSnap brand green
const TINT = "#CFE8D9";

export function BookSnapCaseStudy() {
  return (
    <CaseStudy accent={ACCENT}>
      <Hero
        kicker="Case study · 2025 · Product & UX"
        logo={bookLogo}
        title={
          <>
            BookSnap — don't just read a book, <Em>talk to it.</Em>
          </>
        }
        lead={
          <>
            An <Strong>AI book summary & deep reading companion</Strong> helping busy readers,
            students, and professionals understand books faster through summaries and conversational
            insights with <Strong>Ask.ai</Strong>.
          </>
        }
        image={bookThumbnail}
        imageAlt="BookSnap product screens showcase"
        imageTint={TINT}
        meta={[
          { label: "My Role", value: "Jr. Product Manager, UX Researcher & UI Designer" },
          { label: "Team", value: "Product · UI/UX · AI · FE · BE" },
          { label: "Company", value: "PT. LinkIT360, Jakarta" },
          { label: "Status", value: "Web portal live · AI feature available" },
          { label: "Content", value: "200+ book summaries" },
          { label: "Business Model", value: "Freemium + 7-day Rp0 free trial" },
        ]}
        link={{ href: "https://booksnap.ai", label: "Visit booksnap.ai" }}
      />

      <Section
        eyebrow="The problem"
        title={
          <>
            People want to read more — but rarely <Em>finish</Em> full books.
          </>
        }
        intro={
          <>
            Existing summary platforms help users get the main idea, but they often stop at passive
            reading. The real question wasn't <Em>"can we summarize books faster?"</Em> It was:{" "}
            <Strong>
              can we help users understand books more deeply, ask questions, and turn summaries into
              useful knowledge?
            </Strong>
          </>
        }
      >
        <Note label="What I did">
          As a Jr. PM with a UI/UX background, I helped define how the AI reading experience should
          feel useful, simple, and trustworthy — shaping the product around one idea:{" "}
          <Strong>users should be able to have a conversation with the book, not just read a static summary.</Strong>
        </Note>
      </Section>

      <Section
        eyebrow="Product direction"
        title="From a summary library to a reading companion."
        intro="BookSnap pairs 200+ summaries with Ask.ai — so users can explore each book conversationally."
        alt
      >
        <Table
          cols="1fr 2fr"
          head={["Capability", "What users can do"]}
          rows={[
            ["Ask key ideas", "Get the core thesis of any book in seconds"],
            ["Clarify confusing parts", "Re-explain dense ideas in simple language"],
            ["Request examples", "Ask for practical, real-world use cases"],
            ["Compare concepts", "Connect ideas across chapters or books"],
            ["Extract takeaways", "Pull actionable lessons for daily life"],
            ["Deeper insights", "Go beyond what the summary alone shows"],
          ]}
        />
      </Section>

      <Section eyebrow="Research & product insights" title="Three insights that shaped the direction.">
        <InsightList>
          <Insight n={1} title="The strongest value isn't the summary — it's the conversation after.">
            Summaries help users understand a book quickly, but Ask.ai creates deeper value by letting
            users explore what matters to them personally. Instead of just reading{" "}
            <Em>"this book is about productivity,"</Em> they can ask{" "}
            <Strong>"how can I apply this to my daily work routine?"</Strong>
          </Insight>
          <Insight n={2} title="Freemium needs to show enough value before asking users to pay.">
            Free users access limited parts of the product, while premium unlocks the full experience.
            The Rp0 7-day trial matters because{" "}
            <Strong>it gives users time to experience the full product before paying</Strong> —
            reducing payment hesitation.
          </Insight>
          <Insight n={3} title="Ask.ai needs guidance — so users know what to ask.">
            Open-ended AI feels powerful but can also feel confusing. Starter prompts like{" "}
            <Em>"Summarize the main idea,"</Em> <Em>"Give me 5 key takeaways,"</Em> or{" "}
            <Em>"Explain this book like I'm a beginner"</Em> help users discover what Ask.ai can do.
          </Insight>
        </InsightList>
      </Section>

      <Section eyebrow="The key decisions" title="What we shipped, planned, and why." alt>
        <Table
          cols="1.6fr 0.9fr 2fr"
          head={["Decision", "Outcome", "Why"]}
          rows={[
            ["Provide 200+ book summaries", "✅ Shipped", "Gives users instant content value"],
            ["Add Ask.ai book assistant", "✅ Shipped", "Turns passive reading into interactive learning"],
            ["Use freemium model", "✅ Shipped", "Allows users to try before subscribing"],
            ["Add Rp0 7-day free trial", "✅ Shipped", "Reduces payment hesitation"],
            ["Limit free access to selected features", "✅ Shipped", "Creates clear premium upgrade path"],
            ["Add guided AI prompt suggestions", "💡 Recommended", "Helps users understand what Ask.ai can do"],
          ]}
        />
        <Callout label="The hardest call">
          Going beyond a static summary library meant investing in Ask.ai before the market expected
          it — choosing <Strong>conversational depth over a bigger content catalog.</Strong>
        </Callout>
      </Section>

      <Section eyebrow="What shipped" title="The product that's live today.">
        <Pills>
          <Pill>200+ book summaries</Pill>
          <Pill>Ask.ai book assistant</Pill>
          <Pill>Deep insight exploration</Pill>
          <Pill>Freemium access</Pill>
          <Pill>Premium subscription</Pill>
          <Pill>Rp0 7-day free trial</Pill>
        </Pills>
        <div className="mt-6">
          <StatusCards
            items={[
              { label: "Web Portal", state: "Live", live: true },
              { label: "Ask.ai Feature", state: "Available", live: true },
            ]}
          />
        </div>
      </Section>

      <Reflection
        different={
          <>
            I'd test whether users understand how to use Ask.ai{" "}
            <Em>without instructions</Em>. AI features are powerful, but only if users know
            what kinds of questions they can ask.
          </>
        }
        learned={
          <>
            For AI reading products, speed is only the entry point. The deeper value comes when users
            feel like they can <Em>explore knowledge in their own way</Em> — BookSnap
            shouldn't only help users read faster, it should help them think deeper.
          </>
        }
      />
    </CaseStudy>
  );
}
