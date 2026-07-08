export type Parking = {
  id: string;
  attractionId: string;
  name: string;
  free: boolean;
  covered: boolean;
};

export const parking: Parking[] = [
  {
    id: "colmar-p1",
    attractionId: "colmar",
    name: "Parking Rapp",
    free: false,
    covered: true,
  },
  {
    id: "eguisheim-p1",
    attractionId: "eguisheim",
    name: "Parking Muré",
    free: true,
    covered: false,
  },
  {
    id: "triberg-p1",
    attractionId: "triberg",
    name: "Triberg Wasserfälle Parkplatz",
    free: false,
    covered: false,
  },
];