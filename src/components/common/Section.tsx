import type { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
}

function Section({ children, className = "" }: SectionProps) {
  return (
    <section className={`py-16 ${className}`}>
      {children}
    </section>
  );
}

export default Section;