import { motion } from "motion/react";
import type { ReactNode } from "react";

interface MotionHoverProps {
  children: ReactNode;
}

function MotionHover({ children }: MotionHoverProps) {
  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      whileTap={{
        scale: 0.98,
      }}
      transition={{
        duration: 0.2,
      }}
    >
      {children}
    </motion.div>
  );
}

export default MotionHover;