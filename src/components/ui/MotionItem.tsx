import { motion } from "motion/react";
import type { ReactNode } from "react";

interface MotionItemProps {
  children: ReactNode;
}

function MotionItem({ children }: MotionItemProps) {
  return (
    <motion.div
      variants={{
        hidden: {
          opacity: 0,
          y: 40,
        },
        visible: {
          opacity: 1,
          y: 0,
        },
      }}
      transition={{
        duration: 0.5,
      }}
    >
      {children}
    </motion.div>
  );
}

export default MotionItem;