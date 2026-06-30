import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: "sm" | "md" | "lg";
}

function Card({
  children,
  className = "",
  padding = "lg",
}: CardProps) {
  const paddingClasses = {
    sm: "p-6",
    md: "p-8",
    lg: "p-10",
  };

  return (
    <div
      className={`
        rounded-3xl
        border
        border-white/10
        bg-gradient-to-br
        from-[#123022]
        to-[#07150E]
        shadow-2xl
        ${paddingClasses[padding]}
        ${className}
      `}
    >
      {children}
    </div>
  );
}

export default Card;