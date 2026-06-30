import { NavLink } from "react-router-dom";

interface NavItemProps {
  label: string;
  path: string;
}

function NavItem({
  label,
  path,
}: NavItemProps) {
  return (
    <NavLink
      to={path}
      className={({ isActive }) =>
        `
        relative
        px-3
        py-2
        text-sm
        font-medium
        transition-colors
        duration-300
        ${
          isActive
            ? "text-[#FFC72C]"
            : "text-gray-300 hover:text-white"
        }
      `
      }
    >
      {label}
    </NavLink>
  );
}

export default NavItem;