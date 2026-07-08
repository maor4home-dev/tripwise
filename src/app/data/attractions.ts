import { Attraction } from "./types";

export const attractions: Attraction[] = [
  {
    id: "colmar",
    name: "קולמר",
    country: "France",
    village: "Colmar",
    description: "העיר העתיקה, ונציה הקטנה, שווקים ותעלות.",
    visitTime: 240,
    kids: true,
    indoor: false,
    heroImage: "/images/attractions/colmar.jpg",
    gallery: [
      "/images/attractions/colmar.jpg",
      "/images/attractions/colmar2.jpg",
      "/images/attractions/colmar3.jpg",
    ],
    location: {
      lat: 48.079,
      lng: 7.358,
    },
    googleMaps: "",
    website: "",
  },

  {
    id: "eguisheim",
    name: "אגיסהיים",
    country: "France",
    village: "Eguisheim",
    description: "אחד הכפרים היפים ביותר באירופה.",
    visitTime: 120,
    kids: true,
    indoor: false,
    heroImage: "/images/attractions/eguisheim.jpg",
    gallery: [
      "/images/attractions/eguisheim.jpg",
    ],
    location: {
      lat: 48.042,
      lng: 7.307,
    },
    googleMaps: "",
    website: "",
  },

  {
    id: "europapark",
    name: "Europa Park",
    country: "Germany",
    description: "פארק השעשועים הגדול באירופה.",
    visitTime: 720,
    kids: true,
    indoor: false,
    heroImage: "/images/attractions/europapark.jpg",
    gallery: [
      "/images/attractions/europapark.jpg",
    ],
    location: {
      lat: 48.266,
      lng: 7.722,
    },
    googleMaps: "",
    website: "",
  },

  {
    id: "triberg",
    name: "מפלי טריברג",
    country: "Germany",
    village: "Triberg",
    description: "המפלים המפורסמים של היער השחור.",
    visitTime: 90,
    kids: true,
    indoor: false,
    heroImage: "/images/attractions/triberg.jpg",
    gallery: [
      "/images/attractions/triberg.jpg",
    ],
    location: {
      lat: 48.131,
      lng: 8.233,
    },
    googleMaps: "",
    website: "",
  },
];