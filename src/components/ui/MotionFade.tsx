import { motion } from "motion/react";
import type { ReactNode } from "react";

interface MotionFadeProps {
  children: ReactNode;
}

function MotionFade({ children }: MotionFadeProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
}

export default MotionFade;