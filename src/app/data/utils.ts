import { attractions } from "./attractions";
import { routes } from "./routes";
import { restaurants } from "./restaurants";
import { cafes } from "./cafes";
import { parking } from "./parking";
import { hotels } from "./hotels";

export const getRoute = (id: number) =>
  routes.find((r) => r.id === id);

export const getAttraction = (id: string) =>
  attractions.find((a) => a.id === id);

export const getRouteAttractions = (routeId: number) => {
  const route = getRoute(routeId);

  if (!route) return [];

  return route.attractionIds
    .map((id) => getAttraction(id))
    .filter(Boolean);
};

export const getRestaurants = (attractionId: string) =>
  restaurants.filter((r) => r.attractionId === attractionId);

export const getCafes = (attractionId: string) =>
  cafes.filter((c) => c.attractionId === attractionId);

export const getParking = (attractionId: string) =>
  parking.filter((p) => p.attractionId === attractionId);

export const getHotel = (id: string) =>
  hotels.find((h) => h.id === id);