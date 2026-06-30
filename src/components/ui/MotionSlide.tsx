import { motion } from "motion/react";
import type { ReactNode } from "react";

interface MotionSlideProps {
  children: ReactNode;
}

function MotionSlide({ children }: MotionSlideProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 50,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
}

export default MotionSlide;