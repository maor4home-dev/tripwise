export type Cafe = {
  id: string;
  attractionId: string;
  name: string;
  kids: boolean;
};

export const cafes: Cafe[] = [
  {
    id: "colmar-cafe-1",
    attractionId: "colmar",
    name: "L'Atelier du Peintre Café",
    kids: true,
  },
  {
    id: "eguisheim-cafe-1",
    attractionId: "eguisheim",
    name: "Pâtisserie Marx",
    kids: true,
  },
  {
    id: "triberg-cafe-1",
    attractionId: "triberg",
    name: "Café Schäfer",
    kids: true,
  },
];