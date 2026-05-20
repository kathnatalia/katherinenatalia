import { motion } from "framer-motion";

export function StickyNote() {
  return (
    <motion.div
      drag
      dragMomentum={false}
      whileDrag={{ scale: 1.04, rotate: 0 }}
      initial={{ rotate: -3 }}
      className="font-handwriting absolute z-10 w-[160px] cursor-grab select-none rounded-[2px] bg-yellow-200 p-3 text-[15px] leading-tight text-neutral-800 shadow-[2px_4px_12px_rgba(0,0,0,0.15)] active:cursor-grabbing"
      style={{ left: 32, top: 56 }}
    >
      <div className="mb-1 text-[17px] font-bold">To Do:</div>
      <div>✓ Ship LullaDream APK</div>
      <div>→ Kimee PRD review</div>
      <div>→ Update portfolio</div>
      <div>→ Coffee ☕</div>
    </motion.div>
  );
}
