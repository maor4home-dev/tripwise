export type Attraction = {
  id: string;
  name: string;
  country: "France" | "Germany";
  village?: string;
  description: string;
  visitTime: number;
  kids: boolean;
  indoor: boolean;

  heroImage: string;
  gallery: string[];

  location: {
    lat: number;
    lng: number;
  };

  googleMaps: string;
  website?: string;
};

export type Route = {
  id: number;

  title: string;
  subtitle: string;

  country: "France" | "Germany";

  duration: string;

  heroImage: string;

  kids: boolean;

  attractionIds: string[];

  tags: string[];

  recommendedMonths: number[];

  rainyDay: boolean;

  rating: number;
};

export type TripDay = {
  day: number;
  date: string;
  routeId?: number;
  notes?: string;
};

export type Trip = {
  id: string;

  hotel: string;

  arrivalDate: string;
  departureDate: string;

  days: TripDay[];
};