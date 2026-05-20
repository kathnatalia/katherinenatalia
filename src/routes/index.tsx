import { createFileRoute } from "@tanstack/react-router";
import { Desktop } from "@/components/desktop/Desktop";
import { PageTransition } from "@/components/PageTransition";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Katherine Natalia — Product Designer" },
      {
        name: "description",
        content:
          "Portfolio of Katherine Natalia, product designer crafting AI, EdTech, and HealthTech experiences. Explore her work as folders on a macOS desktop.",
      },
      { property: "og:title", content: "Katherine Natalia — Product Designer" },
      {
        property: "og:description",
        content: "An interactive macOS desktop portfolio. Open the folders to explore case studies.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PageTransition>
      <Desktop />
    </PageTransition>
  );
}
