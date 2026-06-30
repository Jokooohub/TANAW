import type { ReactNode } from "react";

interface GridProps {
  children: ReactNode;
  columns?: 1 | 2 | 3 | 4;
}

function Grid({
  children,
  columns = 2,
}: GridProps) {
  const gridCols = {
    1: "grid-cols-1",

    2: "lg:grid-cols-2",

    3: "lg:grid-cols-3",

    4: "lg:grid-cols-4",
  };

  return (
    <div
      className={`
        grid
        gap-16
        items-center
        ${gridCols[columns]}
      `}
    >
      {children}
    </div>
  );
}

export default Grid;