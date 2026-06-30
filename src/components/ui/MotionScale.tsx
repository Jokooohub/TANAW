import { motion } from "motion/react";
import type { ReactNode } from "react";

interface MotionScaleProps {
  children: ReactNode;
}

function MotionScale({ children }: MotionScaleProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.95,
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.6,
      }}
    >
      {children}
    </motion.div>
  );
}

export default MotionScale;