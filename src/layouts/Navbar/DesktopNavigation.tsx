import NavItem from "./NavItem";

import { navigation } from "../../config/navigation";

function DesktopNavigation() {
  return (
    <nav className="hidden items-center gap-2 lg:flex">
      {navigation.map((item) => (
        <NavItem
          key={item.path}
          label={item.label}
          path={item.path}
        />
      ))}
    </nav>
  );
}

export default DesktopNavigation;