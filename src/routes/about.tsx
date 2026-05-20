import { createFileRoute } from "@tanstack/react-router";
import { AboutMePage } from "@/components/case-studies/AboutMePage";
import { MenuBar } from "@/components/desktop/MenuBar";
import { NavBar } from "@/components/desktop/NavBar";
import { PageTransition } from "@/components/PageTransition";
import { EtheralShadow } from "@/components/ui/etheral-shadow";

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
    <div className="desktop-bg min-h-screen relative">
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <EtheralShadow color="rgba(80, 130, 220, 0.55)" animation={{ scale: 100, speed: 90 }} noise={{ opacity: 0.1, scale: 1.2 }} sizing="fill" style={{ width: '100%', height: '100%' }} />
      </div>
      <MenuBar />
      <NavBar />
      <PageTransition>
        <AboutMePage />
      </PageTransition>
    </div>
  );
}
