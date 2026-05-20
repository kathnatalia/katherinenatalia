import { motion, AnimatePresence } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { ScrollRootContext } from "./ScrollRootContext";

type Props = {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
};

export function CaseStudyWindow({ open, title, onClose, children }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 p-2 sm:p-4"
          initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
          animate={{ opacity: 1, backdropFilter: "blur(8px)" }}
          exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
        >
          <motion.div
            drag
            dragMomentum={false}
            dragListener={false}
            initial={{ scale: 0.6, opacity: 0, y: 80, filter: "blur(10px)" }}
            animate={{ scale: 1, opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ scale: 0.5, opacity: 0, y: 120, filter: "blur(8px)" }}
            transition={{
              type: "spring",
              stiffness: 320,
              damping: 28,
              mass: 0.8,
              opacity: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
              filter: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
            }}
            onClick={(e) => e.stopPropagation()}
            className="z-[70] flex h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black/10 sm:h-[80vh]"
          >
            <div className="flex h-9 items-center gap-2 border-b border-black/10 bg-[#ECECEC] px-3">
              <button
                onClick={onClose}
                className="h-3 w-3 rounded-full bg-[#FF5F57] ring-1 ring-black/10 hover:brightness-90"
                aria-label="Close"
              />
              <button
                onClick={onClose}
                className="h-3 w-3 rounded-full bg-[#FEBC2E] ring-1 ring-black/10 hover:brightness-90"
                aria-label="Minimize"
              />
              <div className="h-3 w-3 rounded-full bg-[#28C840] ring-1 ring-black/10" />
              <div className="flex-1 text-center text-[13px] font-medium text-neutral-700">
                {title}
              </div>
              <div className="w-12" />
            </div>
            <div ref={scrollRef} className="mac-scroll flex-1 overflow-y-auto bg-white">
              <ScrollRootContext.Provider value={scrollRef}>
                {children}
              </ScrollRootContext.Provider>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
