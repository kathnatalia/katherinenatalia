import { PALETTE } from "@/lib/palette";
import minutexDetail from "@/assets/minutex-detail.png";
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

const ACCENT = PALETTE.blue; // MinuteX brand blue
const TINT = "#DCE7FB";

export function MinuteXCaseStudy() {
  return (
    <CaseStudy accent={ACCENT}>
      <Hero
        kicker="Case study · 2026 · Usability Research · AI SaaS"
        title={
          <>
            MinuteX — pressure-testing a live product <Em>before it scales.</Em>
          </>
        }
        lead={
          <>
            MinuteX is an <Strong>AI meeting notetaker</Strong> — a bot joins Google Meet and Zoom
            calls, transcribes them in Bahasa Indonesia and English, and turns each one into
            Minutes of Meeting and action items. Phase 1 is <Strong>already live</Strong> and in
            daily use inside the company. My job: run usability testing with those first users,
            collect their pain points, and turn them into a prioritized{" "}
            <Strong>Phase 2 improvement plan.</Strong>
          </>
        }
        image={minutexDetail}
        imageTint={TINT}
        imageAlt="MinuteX product screens showcase"
        meta={[
          { label: "My Role", value: "Product Manager · Usability Research · UI Designer" },
          { label: "Company", value: "PT. LinkIT360, Jakarta" },
          { label: "Product Stage", value: "Phase 1 live · used internally" },
          { label: "My Focus", value: "Usability testing → Phase 2 backlog" },
          { label: "Platforms", value: "Web app + companion mobile" },
          { label: "Meeting Platforms", value: "Google Meet · Zoom" },
        ]}
        link={{ href: "https://minutex-lp.vercel.app", label: "View landing page" }}
      />

      <Section
        eyebrow="The context"
        title={
          <>
            The features shipped. The real question is whether they <Em>work for people.</Em>
          </>
        }
        intro={
          <>
            Phase 1 delivered the core: bot capture, live and final transcripts, AI summaries,
            Minutes of Meeting, and a basic calendar module. It's <Strong>live and being used by
            our own teams</Strong> before any external rollout — which makes this the right moment
            to find where the experience breaks — while the users are close and change is still
            easy to make.
          </>
        }
      >
        <Note label="What I own">
          I run usability testing with our internal users, collect their feedback and friction
          points, and synthesize them into a <Strong>prioritized list of improvements for Phase
          2</Strong> — so the next build is driven by how people actually use MinuteX, not by
          assumptions.
        </Note>
      </Section>

      <Section
        eyebrow="How I'm testing it"
        title="Task-based sessions with the people who use it every day."
        intro="Rather than ask users what they want, I watch them try to get real jobs done in the live product and note exactly where they hesitate, backtrack, or work around it."
        alt
      >
        <Table
          cols="1.3fr 1.7fr"
          head={["Task I set", "What I watch for"]}
          rows={[
            ["Record & find a meeting", "Do they trust capture happened? Can they find it later?"],
            ["Read the summary / MoM", "Which tab do they use — and do the two confuse them?"],
            ["Act on an action item", "Do outcomes actually get tracked, or read and forgotten?"],
            ["Share with a teammate", "Is collaboration obvious, or does it feel single-player?"],
            ["Start capture reliably", "Do they remember to hit record before the call starts?"],
          ]}
        />
        <Note label="How I capture it">
          Every session becomes tagged observations — friction points, feature requests, and
          verbatim quotes — which I cluster into <Strong>themes</Strong> so a one-off complaint and
          a recurring blocker don't get weighted the same.
        </Note>
      </Section>

      <Section eyebrow="What testing surfaced" title="Four themes behind most of the friction.">
        <InsightList>
          <Insight n={1} title="The record is passive — people read it, then still chase the work by hand.">
            Users get an accurate transcript and summary, but action items sit as static text.
            Follow-through still depends on someone <Strong>re-reading the notes</Strong> — the
            product captures the meeting but doesn't yet drive the outcome.
          </Insight>
          <Insight n={2} title="Summary and MoM overlap — users aren't sure which one to trust.">
            The two tabs cover similar ground, so people bounce between them looking for the
            "real" one. It reads as <Strong>duplication, not choice</Strong> — a clear signal to
            consolidate or sharply differentiate them.
          </Insight>
          <Insight n={3} title="Capture depends on memory — and memory fails.">
            The most common lost meeting is the one nobody started recording. Users kept asking for
            it to <Strong>just join on its own</Strong> from the calendar instead of relying on a
            manual step before every call.
          </Insight>
          <Insight n={4} title="It still feels single-player despite being a team tool.">
            Sharing and assigning across teammates isn't obvious, so the notes stay with whoever
            recorded them. The value doesn't yet <Strong>compound across the team.</Strong>
          </Insight>
        </InsightList>
      </Section>

      <Section eyebrow="The deliverable" title="From pain points to a prioritized Phase 2 backlog." alt>
        <Table
          cols="1.5fr 1.6fr 0.7fr"
          head={["Pain point", "Phase 2 improvement", "Priority"]}
          rows={[
            ["Forgetting to record", "Calendar bot that auto-joins Meet & Zoom", "P0"],
            ["Action items get forgotten", "Make them first-class: assignee, due date, reminders", "P0"],
            ["Summary vs MoM confusion", "Consolidate or clearly differentiate the two", "P0"],
            ["Feels single-player", "Workspaces + shared meeting libraries", "P1"],
            ["“Where did we decide X?”", "Ask MinuteX — chat over meeting history", "P1"],
          ]}
        />
        <Callout label="How I prioritize">
          I weight each item by <Strong>how often it came up × how much it blocks the core job</Strong>{" "}
          — so the backlog leads with friction that hits capture and follow-through, the two things
          MinuteX has to get right before it earns a wider rollout.
        </Callout>
      </Section>

      <Section eyebrow="Where things stand" title="Phase 1 live, Phase 2 shaped by evidence.">
        <Pills>
          <Pill>Google Meet & Zoom capture</Pill>
          <Pill>Multilingual transcript (ID + EN)</Pill>
          <Pill>AI Minutes of Meeting</Pill>
          <Pill>Calendar module</Pill>
          <Pill>Internal rollout</Pill>
        </Pills>
        <div className="mt-6">
          <StatusCards
            items={[
              { label: "Phase 1", state: "Live (internal)", live: true },
              { label: "Usability Testing", state: "In progress", live: true },
              { label: "Phase 2", state: "Backlog shaped", live: false },
            ]}
          />
        </div>
      </Section>

      <Reflection
        different={
          <>
            I'd pair the qualitative sessions with <Em>lightweight analytics</Em> from the
            start — some Phase 1 baselines simply weren't instrumented, so I can show where users
            struggle but can't yet size how many. Numbers would make the backlog even harder to
            argue with.
          </>
        }
        learned={
          <>
            Shipping the features isn't the finish line. Testing a live product made it obvious that
            MinuteX's gaps aren't in transcription — they're in <Em>capture and
            follow-through.</Em> The most valuable thing I can hand Phase 2 isn't a feature
            list, it's evidence of where real users actually get stuck.
          </>
        }
      />
    </CaseStudy>
  );
}
