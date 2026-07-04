import { createFileRoute } from "@tanstack/react-router";
import { AboutMePage } from "@/components/case-studies/AboutMePage";
import { SubNav } from "@/components/home/SubNav";
import { PageTransition } from "@/components/PageTransition";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Me — Katherine Natalia" },
      {
        name: "description",
        content:
          "Katherine Natalia is a product manager and UX researcher based in Jakarta, designing AI, EdTech, and HealthTech products.",
      },
      { property: "og:title", content: "About Me — Katherine Natalia" },
      {
        property: "og:description",
        content:
          "From UI/UX to Product: how Katherine Natalia approaches research-led product design.",
      },
    ],
  }),
  component: AboutRoute,
});

function AboutRoute() {
  return (
    <div className="paper-bg grain relative min-h-screen pt-20">
      <SubNav />
      <PageTransition>
        <AboutMePage />
      </PageTransition>
    </div>
  );
}
