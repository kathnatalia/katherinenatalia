import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Props = {
  open: boolean;
  title: string;
  accent?: string;
  onClose: () => void;
  children: ReactNode;
};

/**
 * Full-page editorial reader for a case study. Takes over the page with a soft
 * rise-and-blur transition and a minimal sticky top bar. It scrolls with the
 * window (not an inner container) so in-view reveals fire reliably everywhere.
 */
export function CaseStudyReader({ open, onClose, children }: Props) {
  // Jump to top on open; close on Escape.
  useEffect(() => {
    if (!open) return;
    window.scrollTo(0, 0);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="relative z-[80] min-h-screen bg-[#f6f4ef]"
          initial={{ opacity: 0, y: 26, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: 18, filter: "blur(8px)" }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {/* sticky floating controls — circular back (arrow) + close (x) */}
          <div className="pointer-events-none sticky top-0 z-20 flex items-center justify-between px-4 py-4 sm:px-6">
            <button
              onClick={onClose}
              aria-label="Back to work"
              className="group pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#267f53] text-[#f6f4ef] shadow-md transition hover:brightness-95"
            >
              <ArrowLeft className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5" />
            </button>
            <button
              onClick={onClose}
              aria-label="Close"
              className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FCCA59] text-[#1b1916] shadow-md transition hover:brightness-95"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
