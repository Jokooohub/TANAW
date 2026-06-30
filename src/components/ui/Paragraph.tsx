import type { ReactNode } from "react";

interface ParagraphProps {
  children: ReactNode;
}

function Paragraph({ children }: ParagraphProps) {
  return (
    <p
      className="
        mt-6
        max-w-2xl
        text-lg
        leading-8
        text-gray-400
      "
    >
      {children}
    </p>
  );
}

export default Paragraph;