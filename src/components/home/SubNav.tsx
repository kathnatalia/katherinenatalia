import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { EASE } from "@/components/home/motion";

const LINKEDIN = "https://www.linkedin.com/in/katherinenatalia/";

const LINKS = [
  { to: "/about" as const, label: "About" },
  { to: "/work-experience" as const, label: "Experience" },
  { to: "/tools" as const, label: "Tools" },
];

/** Minimal top bar for the secondary (paper-themed) pages. */
export function SubNav() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="mx-auto mt-2 flex max-w-5xl items-center justify-between gap-3 rounded-full border border-black/5 bg-[#f6f4ef]/80 px-4 py-3 shadow-[0_8px_30px_rgba(20,18,15,0.06)] backdrop-blur-xl sm:mt-3 sm:px-5"
        style={{ maxWidth: "min(64rem, calc(100% - 1.5rem))" }}
      >
        <Link
          to="/"
          className="group inline-flex items-center gap-2 text-[13px] font-semibold tracking-tight text-[#1b1916]"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
          Katherine Natalia
        </Link>
        <nav className="flex items-center gap-1 text-[13px] font-medium text-[#56524a]">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeProps={{ className: "text-[#1b1916]" }}
              className="hidden rounded-full px-3 py-1.5 transition-colors hover:text-[#1b1916] sm:inline-block"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 inline-flex items-center gap-1 rounded-full bg-[#267f53] px-4 py-1.5 text-[13px] font-medium text-[#f6f4ef] transition-transform duration-300 hover:-translate-y-0.5"
          >
            LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </nav>
      </div>
    </motion.header>
  );
}
