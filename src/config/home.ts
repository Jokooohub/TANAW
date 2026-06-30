import {
  FaMapMarkedAlt,
  FaBuilding,
  FaCube,
} from "react-icons/fa";

export const hero = {
  badge: "CSU Smart Campus Platform",

  title: "Explore Caraga State University",

  highlight: "Like Never Before.",

  description:
    "TAN-AW transforms the way students, faculty, staff, and visitors navigate Caraga State University through an interactive campus map and immersive digital twin experience.",

  primaryButton: {
    text: "Explore Campus",
    link: "/campus",
  },

  secondaryButton: {
    text: "Learn More",
    link: "/about",
  },
};

export const features = [
  {
    icon: FaMapMarkedAlt,

    title: "Interactive Campus Map",

    description:
      "Navigate Caraga State University through an interactive 2D campus map with building locations and landmarks.",

    link: "/campus",
  },

  {
    icon: FaBuilding,

    title: "Building & Office Directory",

    description:
      "Quickly locate university buildings, offices, departments, and campus facilities.",

    link: "/buildings",
  },

  {
    icon: FaCube,

    title: "3D Digital Twin",

    description:
      "Experience CSU through immersive 3D visualization powered by CesiumJS, Three.js, and Blender models.",

    link: "/campus",
  },
];

export const statistics = [
  {
    value: "28+",
    label: "Buildings",
  },

  {
    value: "96+",
    label: "Offices",
  },

  {
    value: "140+",
    label: "Rooms",
  },

  {
    value: "12+",
    label: "Laboratories",
  },
];

export const cta = {
  title: "Ready to Explore Caraga State University?",

  description:
    "Experience the campus through an interactive map and immersive digital twin platform.",

  button: {
    text: "Launch Campus Map",
    link: "/campus",
  },
};