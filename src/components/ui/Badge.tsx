import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
}

function Badge({ children }: BadgeProps) {
  return (
    <span
      className="
        inline-flex
        items-center
        rounded-full
        border
        border-green-700
        bg-green-900/30
        px-4
        py-2
        text-sm
        font-medium
        text-green-300
      "
    >
      {children}
    </span>
  );
}

export default Badge;