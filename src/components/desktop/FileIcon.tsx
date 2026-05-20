import { motion } from "framer-motion";

type Props = {
  label: string;
  variant: "txt" | "pdf";
  style?: React.CSSProperties;
  onOpen?: () => void;
};

export function FileIcon({ label, variant, style, onOpen }: Props) {
  return (
    <motion.button
      drag
      dragMomentum={false}
      onDoubleClick={onOpen}
      whileHover={{ y: -2 }}
      className="absolute z-10 flex w-[72px] flex-col items-center gap-1 focus:outline-none"
      style={style}
    >
      <div className="relative h-[60px] w-[48px] rounded-[3px] bg-white shadow-[0_2px_6px_rgba(0,0,0,0.12)]">
        <div className="absolute right-0 top-0 h-3 w-3 rounded-bl-sm bg-neutral-200 shadow-[inset_1px_-1px_2px_rgba(0,0,0,0.1)]" />
        {variant === "txt" ? (
          <div className="absolute inset-x-2 top-5 space-y-[3px]">
            {[10, 8, 9, 6, 8].map((w, i) => (
              <div
                key={i}
                className="h-[2px] rounded-full bg-neutral-300"
                style={{ width: `${w * 4}px` }}
              />
            ))}
          </div>
        ) : (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-sm bg-red-500 px-1 py-0.5 text-[8px] font-bold text-white">
            PDF
          </div>
        )}
      </div>
      <span className="rounded bg-black/30 px-1 text-[10px] text-white shadow-sm backdrop-blur-sm">
        {label}
      </span>
    </motion.button>
  );
}
