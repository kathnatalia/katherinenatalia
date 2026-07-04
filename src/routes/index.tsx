import { createFileRoute } from "@tanstack/react-router";
import { Landing } from "@/components/home/Landing";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Katherine Natalia — Product Designer" },
      {
        name: "description",
        content:
          "Katherine Natalia pairs a designer's eye with a product mind — research-led work across AI, EdTech, and HealthTech. Explore selected case studies.",
      },
      { property: "og:title", content: "Katherine Natalia — Product Designer & PM" },
      {
        property: "og:description",
        content: "Research-led product design across AI, EdTech, and HealthTech. Selected work and case studies.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <Landing />;
}
