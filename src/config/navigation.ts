export interface NavigationItem {
  label: string;
  path: string;
}

export const navigation: NavigationItem[] = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "Campus",
    path: "/campus",
  },
  {
    label: "Buildings",
    path: "/buildings",
  },
  {
    label: "Offices",
    path: "/offices",
  },
  {
    label: "Landmarks",
    path: "/landmarks",
  },
  {
    label: "About",
    path: "/about",
  },
  {
    label: "Contact",
    path: "/contact",
  },
];