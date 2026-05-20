import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import MacOSDock from "@/components/ui/mac-os-dock";
import finderIcon from "@/assets/dock-finder.png";
import linkedinIcon from "@/assets/dock-linkedin.png";
import gmailIcon from "@/assets/contact-gmail.webp";
import mediumIcon from "@/assets/contact-medium.png";
import whatsappIcon from "@/assets/contact-whatsapp.webp";

const DOCK_ITEMS = [
  { id: "finder",   name: "Other Projects", icon: finderIcon },
  { id: "linkedin", name: "LinkedIn",        icon: linkedinIcon, bg: "#0A66C2" },
  { id: "whatsapp", name: "WhatsApp",        icon: whatsappIcon },
  { id: "gmail",    name: "Gmail",           icon: gmailIcon,   bg: "#ffffff" },
  { id: "medium",   name: "Medium",          icon: mediumIcon,  bg: "#000000" },
];

const HREFS: Record<string, string> = {
  linkedin: "https://www.linkedin.com/in/katherinenatalia/",
  whatsapp: "https://wa.me/6282299114148",
  gmail:    "mailto:katherinenatalia2@gmail.com",
  medium:   "https://medium.com/@katherinenatalia2",
};

function PortfolioModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="relative flex flex-col overflow-hidden rounded-2xl border border-white/40 bg-white/90 shadow-2xl backdrop-blur-xl"
            style={{ width: "min(900px, 92vw)", height: "min(680px, 88vh)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-neutral-200/60 bg-white/80 px-5 py-3">
              <span className="font-system text-[14px] font-semibold text-neutral-800">
                Other Projects — Design Portfolio
              </span>
              <button
                onClick={onClose}
                className="rounded-full p-1.5 text-neutral-500 hover:bg-black/5 hover:text-neutral-900"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <embed src="/portfolio.pdf" type="application/pdf" className="flex-1 w-full" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Dock() {
  const [portfolioOpen, setPortfolioOpen] = useState(false);

  const handleAppClick = (appId: string) => {
    if (appId === "finder") { setPortfolioOpen(true); return; }
    const href = HREFS[appId];
    if (href) window.open(href, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <div className="pointer-events-none fixed bottom-3 left-0 right-0 z-40 flex justify-center">
        <div className="pointer-events-auto">
          <MacOSDock apps={DOCK_ITEMS} onAppClick={handleAppClick} />
        </div>
      </div>
      <PortfolioModal open={portfolioOpen} onClose={() => setPortfolioOpen(false)} />
    </>
  );
}
