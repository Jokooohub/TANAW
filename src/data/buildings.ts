export interface Building {
  id: number;
  name: string;
  code: string;
  description: string;
  floors: number;
  image: string;
}

export const buildings: Building[] = [
  {
    id: 1,
    name: "New Administration Building",
    code: "ADM",
    description: "New Administration Building",
    floors: 2,
    image: "/public/images/buildings/admin.jpg",
  },
  {
    id: 2,
    name: "Batok",
    code: "BAT",
    description: "Science & Technology Building",
    floors: 2,
    image: "/public/images/buildings/batok.jpg",
  },
  {
    id: 3,
    name: "Hiraya",
    code: "HIR",
    description: "College of Computing and Information Systems Building",
    floors: 3,
    image: "/public/images/buildings/hiraya.jpg",
  },
];