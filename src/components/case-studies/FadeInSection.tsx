import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useScrollRoot } from "@/components/modals/ScrollRootContext";

type Props = {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
};

export function FadeInSection({ children, className, style, delay = 0 }: Props) {
  const root = useScrollRoot();
  return (
    <motion.section
      className={className}
      style={style}
      initial={{ opacity: 0, y: 32, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15, root: root ?? undefined }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  );
}
