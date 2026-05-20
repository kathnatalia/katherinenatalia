import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import figmaLogo from "@/assets/tools/figma.png";
import claudeLogo from "@/assets/tools/claude.png";
import chatgptLogo from "@/assets/tools/chatgpt.png";

export type FolderData = {
  id: string;
  label: string;
  sublabel: string;
  description: string;
  thumbnail: string;
  color: string;
  tabColor: string;
  rotation: number;
  defaultPos: { x: number; y: number };
  peek: never[];
  year: string;
  role: string;
};

type Props = {
  folder: FolderData;
  selected: boolean;
  onSelect: () => void;
  onOpen: () => void;
};

const TOOLS = [
  { name: "Figma", img: figmaLogo },
  { name: "Claude", img: claudeLogo },
  { name: "ChatGPT", img: chatgptLogo },
];

export function DesktopFolder({ folder, selected, onOpen }: Props) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="relative cursor-pointer select-none"
      animate={{ width: hovered ? 210 : 168, height: hovered ? 272 : 232 }}
      transition={{ type: "spring", stiffness: 300, damping: 28 }}
      style={{ flexShrink: 0 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={(e) => { e.stopPropagation(); onOpen(); }}
    >
      <div
        className="flex h-full w-full flex-col overflow-hidden rounded-[20px] bg-white shadow-xl"
        style={{
          outline: selected ? "2px solid #0066CC" : "none",
          outlineOffset: 2,
        }}
      >
        {/* Hero image */}
        <div className="relative h-[95px] w-full flex-shrink-0 overflow-hidden bg-neutral-200">
          <img
            src={folder.thumbnail}
            alt={folder.label}
            className="h-full w-full object-cover object-top"
            draggable={false}
          />
        </div>

        {/* White body */}
        <div className="relative flex flex-1 flex-col bg-white">
          {/* folder tab — shows year */}
          <div
            className="absolute left-0 rounded-tr-[14px] bg-white"
            style={{ top: -16, width: "52%", height: 18 }}
          >
            <span className="absolute bottom-[2px] left-4 text-[10px] font-bold text-neutral-700 leading-none">
              {folder.year}
            </span>
          </div>

          <div className="flex flex-1 flex-col px-4 pb-4 pt-3">
            {/* category only */}
            <div className="text-[10px] text-neutral-400">
              {folder.sublabel}
            </div>

            {/* title */}
            <p className="mt-1 text-[14px] font-bold leading-tight text-neutral-900">
              {folder.label}
            </p>

            {/* divider */}
            <div className="my-2.5 h-px bg-neutral-100" />

            {/* description — revealed on hover */}
            <AnimatePresence initial={false}>
              {hovered && (
                <motion.p
                  key="desc"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="text-[10px] leading-[1.55] text-neutral-500"
                >
                  {folder.description}
                </motion.p>
              )}
            </AnimatePresence>

            {/* tool circles — always visible */}
            <div className="mt-auto flex items-center pt-3">
              {TOOLS.map((tool, i) => (
                <div
                  key={tool.name}
                  title={tool.name}
                  className="h-[28px] w-[28px] overflow-hidden rounded-full border-2 border-white shadow-sm"
                  style={{ marginLeft: i > 0 ? -8 : 0, zIndex: TOOLS.length - i }}
                >
                  <img src={tool.img} alt={tool.name} className="h-full w-full object-cover" draggable={false} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
