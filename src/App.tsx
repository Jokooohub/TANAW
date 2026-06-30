import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Campus from "./pages/Campus";
import Buildings from "./pages/Buildings";
import Offices from "./pages/Offices";
import Landmarks from "./pages/Landmarks";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />

        <Route path="/campus" element={<Campus />} />

        <Route path="/buildings" element={<Buildings />} />

        <Route path="/offices" element={<Offices />} />

        <Route path="/landmarks" element={<Landmarks />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}

export default App;