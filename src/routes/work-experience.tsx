import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, GraduationCap, Users } from "lucide-react";
import { MenuBar } from "@/components/desktop/MenuBar";
import { NavBar } from "@/components/desktop/NavBar";
import { PageTransition } from "@/components/PageTransition";
import { EtheralShadow } from "@/components/ui/etheral-shadow";

export const Route = createFileRoute("/work-experience")({
  head: () => ({
    meta: [
      { title: "Work Experience — Katherine Natalia" },
      {
        name: "description",
        content:
          "Roles, education, and organizational experience across product, design, and research.",
      },
      { property: "og:title", content: "Work Experience — Katherine Natalia" },
      {
        property: "og:description",
        content: "A timeline of Katherine's product, design, and research work.",
      },
    ],
  }),
  component: WorkExperienceRoute,
});

type Item = {
  org: string;
  location?: string;
  role: string;
  type?: string;
  period: string;
};

const work: Item[] = [
  {
    org: "PT. LinkIT360",
    location: "Jakarta",
    role: "Jr. Product Manager",
    type: "Contract",
    period: "Jan 2026 – Present",
  },
  {
    org: "PT. LinkIT360",
    location: "Jakarta",
    role: "UI/UX Designer",
    type: "Contract",
    period: "Jan 2024 – Dec 2025",
  },
  {
    org: "PT. Cakrawala Perdana Turangga",
    location: "South Tangerang",
    role: "UI/UX Designer",
    type: "Fulltime",
    period: "Aug 2022 – Aug 2024",
  },
  {
    org: "Vidio dot Com",
    location: "South Tangerang",
    role: "Marketing Graphic Designer",
    type: "Internship",
    period: "Aug 2021 – Dec 2021",
  },
  {
    org: "Sevenads Indonesia",
    location: "Jakarta",
    role: "Graphic Designer",
    type: "Internship",
    period: "Feb 2021 – Jul 2021",
  },
  {
    org: "Traveloka",
    location: "Jakarta",
    role: "Graphic Designer",
    type: "Contract",
    period: "Jan 2021 – Jul 2021",
  },
  {
    org: "Narasi TV",
    location: "Jakarta",
    role: "Graphic Designer",
    type: "Contract",
    period: "Sep 2020 – Dec 2020",
  },
];

const education: Item[] = [
  { org: "Dibimbing.id", role: "UI/UX Design", period: "Aug 2024 – Dec 2024" },
  {
    org: "Universitas Pelita Harapan",
    role: "Bachelor of Management",
    period: "Sep 2021 – Dec 2023",
  },
  {
    org: "Universitas Indonesia",
    role: "Creative Advertising",
    type: "Diploma Degree",
    period: "Sep 2018 – Sep 2021",
  },
];

const orgs: Item[] = [
  {
    org: "8th UI Art War",
    role: "Vice Project Officer (Mural Division)",
    period: "Jun 2019 – Dec 2019",
  },
  {
    org: "Asian Games 2018",
    role: "Liaison Officer",
    period: "Aug 2018 – Sep 2018",
  },
];

function Section({
  title,
  icon,
  items,
  dotColor,
}: {
  title: string;
  icon: React.ReactNode;
  items: Item[];
  dotColor: string;
}) {
  return (
    <div>
      <div className="mb-6 flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/70 text-neutral-800 shadow-sm backdrop-blur">
          {icon}
        </span>
        <h2 className="text-[20px] font-semibold tracking-tight text-neutral-900">
          {title}
        </h2>
      </div>
      <ol className="relative space-y-6 border-l border-neutral-300/60 pl-8">
        {items.map((it, i) => (
          <li key={i} className="relative">
            <span
              className="absolute -left-[37px] top-2 h-3 w-3 rounded-full ring-4 ring-white/70"
              style={{ background: dotColor }}
            />
            <div className="rounded-xl border border-white/60 bg-white/70 p-4 shadow-sm backdrop-blur-md">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[16px] font-semibold text-neutral-900">
                  {it.org}
                  {it.location ? (
                    <span className="ml-2 text-[13px] font-normal text-neutral-500">
                      — {it.location}
                    </span>
                  ) : null}
                </h3>
                <span className="text-[12px] uppercase tracking-wider text-neutral-500">
                  {it.period}
                </span>
              </div>
              <p className="mt-1 text-[14px] text-neutral-700">
                {it.role}
                {it.type ? <span className="text-neutral-500"> · {it.type}</span> : null}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function WorkExperienceRoute() {
  return (
    <div className="desktop-bg min-h-screen font-system relative">
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <EtheralShadow color="rgba(80, 130, 220, 0.55)" animation={{ scale: 100, speed: 90 }} noise={{ opacity: 0.1, scale: 1.2 }} sizing="fill" style={{ width: '100%', height: '100%' }} />
      </div>
      <MenuBar />
      <NavBar />
      <PageTransition>
        <section className="px-10 pb-10 pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-neutral-600">
              Experience
            </p>
            <h1 className="font-system text-[32px] font-bold leading-[1.1] tracking-tight text-neutral-900 sm:text-[44px] md:text-[56px] md:leading-[1.05]">
              From graphic design to product — a five-year path through craft, research, and shipping.
            </h1>
          </div>
        </section>

        <div className="mx-auto max-w-3xl space-y-16 px-10 pb-24">
          <Section
            title="Work Experience"
            icon={<Briefcase className="h-4 w-4" />}
            items={work}
            dotColor="#7C5CFA"
          />
          <Section
            title="Education"
            icon={<GraduationCap className="h-4 w-4" />}
            items={education}
            dotColor="#22C55E"
          />
          <Section
            title="Organizational Experience"
            icon={<Users className="h-4 w-4" />}
            items={orgs}
            dotColor="#F59E0B"
          />
        </div>
      </PageTransition>
    </div>
  );
}
