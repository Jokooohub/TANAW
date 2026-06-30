import type { ReactNode } from "react";

interface HeadingProps {
  children: ReactNode;
}

function Heading({ children }: HeadingProps) {
  return (
    <h2
      className="
        mt-6
        text-4xl
        font-bold
        tracking-tight
        text-white
        lg:text-5xl
      "
    >
      {children}
    </h2>
  );
}

export default Heading;