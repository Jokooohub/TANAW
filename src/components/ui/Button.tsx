import { Link } from "react-router-dom";
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  to: string;
  variant?: "primary" | "secondary";
}

function Button({
  children,
  to,
  variant = "primary",
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-xl px-6 py-4 font-semibold transition-all duration-300";

  const variants = {
    primary:
      "bg-[#006B3F] text-white hover:bg-[#0A8A55] hover:scale-105",

    secondary:
      "border border-white/10 text-white hover:bg-white/5 hover:scale-105",
  };

  return (
    <Link
      to={to}
      className={`${baseClasses} ${variants[variant]}`}
    >
      {children}
    </Link>
  );
}

export default Button;