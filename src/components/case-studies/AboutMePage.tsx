import { motion } from "framer-motion";
import photo from "@/assets/katherine-photo.jpeg";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const cardEnter = {
  initial: { opacity: 0, y: 24, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: EASE },
};

const glass = "rounded-3xl border border-white/50 bg-white/20 backdrop-blur-xl shadow-sm";

export function AboutMePage() {
  return (
    <article className="font-system text-neutral-800">
      {/* Hero */}
      <section className="px-6 pb-10 pt-16 sm:px-10 sm:pt-20">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-10 md:flex-row md:items-center">
          <motion.img
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: EASE }}
            src={photo}
            alt="Katherine Natalia"
            className="h-64 w-64 flex-shrink-0 rounded-3xl object-cover shadow-2xl ring-1 ring-black/10 sm:h-72 sm:w-72 md:h-80 md:w-80 grayscale"
          />
          <div className="flex-1 text-center md:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-system text-[32px] font-bold leading-[1.1] tracking-tight text-neutral-900 sm:text-[44px] md:text-[52px] md:leading-[1.05]"
            >
              "I design the experience.{" "}
              <span className="inline-block rounded-2xl bg-[#DCFB6C] px-2 pb-1 text-neutral-900 sm:px-3">
                Now I decide
              </span>{" "}
              what gets built."
            </motion.h1>
          </div>
        </div>
      </section>

      {/* Bento grid */}
      <div className="mx-auto max-w-5xl px-6 pb-24 sm:px-10">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-6 md:auto-rows-auto">
          {/* The origin */}
          <motion.section {...cardEnter} className={`md:col-span-6 p-7 ${glass}`}>
            <h2 className="mb-4 text-[22px] font-bold tracking-tight text-neutral-900">The origin</h2>
            <p className="text-[15px] leading-[1.7] text-neutral-800">
              I started in design because I was drawn to how things look and feel. But the longer
              I worked — crafting wireframes, running usability tests, sitting in research sessions —
              the more I realized I was always asking the question nobody else was asking.
            </p>
            <p className="mt-4 text-[15px] leading-[1.7] text-neutral-800">
              Three years of UI/UX work taught me to see products from the user's perspective. But
              it also showed me the ceiling — so I moved into product.
            </p>
          </motion.section>

          {/* How I work */}
          <motion.section {...cardEnter} className={`md:col-span-3 p-7 ${glass}`}>
            <h2 className="mb-4 text-[22px] font-bold tracking-tight text-neutral-900">How I work</h2>
            <p className="text-[15px] leading-[1.7] text-neutral-800">
              I'm the kind of PM who still opens Figma — not to redesign things, but because I've
              spent years thinking in flows, friction points, and the gap between what a user expects
              and what they actually get.
            </p>
            <p className="mt-3 text-[15px] leading-[1.7] text-neutral-800">
              I lead with research first. Before I prioritize, I want to know what real users
              actually do — not what they say they'll do.
            </p>
          </motion.section>

          {/* Where I'm useful */}
          <motion.section
            {...cardEnter}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
            className={`md:col-span-3 p-7 ${glass}`}
          >
            <h2 className="mb-4 text-[22px] font-bold tracking-tight text-neutral-900">
              Where I'm useful
            </h2>
            <ul className="space-y-3 text-[14.5px] leading-[1.6] text-neutral-800">
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-neutral-700" />
                I can read a usability test and know exactly where the design is lying to us.
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-neutral-700" />
                I can write a user story a designer can actually work from.
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-neutral-700" />
                I can push back because I've felt what bad UX costs a product in retention.
              </li>
            </ul>
          </motion.section>

          {/* What's next */}
          <motion.section {...cardEnter} className={`md:col-span-6 p-7 ${glass}`}>
            <h2 className="mb-4 text-[22px] font-bold tracking-tight text-neutral-900">What's next</h2>
            <p className="text-[15px] leading-[1.7] text-neutral-800">
              I'm looking for a product role where research isn't an afterthought and design is a
              real collaborator. AI, EdTech, HealthTech, consumer apps — I'm drawn to the
              intersection of technology and everyday human behavior.
            </p>
            <p className="mt-3 text-[13px] text-neutral-700">
              Based in Jakarta. Open to SEA-wide and remote opportunities.
            </p>
          </motion.section>
        </div>
      </div>
    </article>
  );
}
