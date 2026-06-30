import { motion } from "motion/react";
import type { ReactNode } from "react";

interface MotionStaggerProps {
  children: ReactNode;
}

function MotionStagger({ children }: MotionStaggerProps) {
  return (
    <motion.div
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.15,
          },
        },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
      }}
    >
      {children}
    </motion.div>
  );
}

export default MotionStagger;