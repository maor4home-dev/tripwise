export type Restaurant = {
  id: string;
  name: string;
  attractionId: string;
  cuisine: string;
  kids: boolean;
  price: "$" | "$$" | "$$$";
};

export const restaurants: Restaurant[] = [
  {
    id: "winstub-colmar",
    name: "Winstub La Petite Venise",
    attractionId: "colmar",
    cuisine: "צרפתי",
    kids: true,
    price: "$$",
  },
  {
    id: "eguisheim-cafe",
    name: "Café de la Place",
    attractionId: "eguisheim",
    cuisine: "בית קפה",
    kids: true,
    price: "$",
  },
  {
    id: "triberg-cafe",
    name: "Berg Café",
    attractionId: "triberg",
    cuisine: "גרמני",
    kids: true,
    price: "$$",
  },
];