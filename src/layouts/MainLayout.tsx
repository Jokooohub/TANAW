import { Outlet } from "react-router-dom";

import Navbar from "./Navbar/Navbar";
import Footer from "./Footer";

function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#07150E] text-white">

      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8">
        <Outlet />
      </main>

      <Footer />

    </div>
  );
}

export default MainLayout;