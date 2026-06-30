import Logo from "./Logo";
import DesktopNavigation from "./DesktopNavigation";
import MobileNavigation from "./MobileNavigation";

import Button from "../../components/ui/Button";

function Navbar() {
  return (
    <header className="sticky top-4 z-50 px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-6 py-4 backdrop-blur-xl shadow-xl">
        <Logo />

        <DesktopNavigation />

        <div className="hidden lg:block">
          <Button to="/campus">
            Explore Campus
          </Button>
        </div>

        <MobileNavigation />
      </div>
    </header>
  );
}

export default Navbar;