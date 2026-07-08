export type Hotel = {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  parking: boolean;
};

export const hotels: Hotel[] = [
  {
    id: "eguisheim-home",
    name: "המלון שלי",
    address: "Route de Wettolsheim, 68420 Eguisheim, France",
    lat: 48.0432,
    lng: 7.2996,
    parking: true,
  },

  {
    id: "alemannenhof",
    name: "Boutique-Hotel Alemannenhof",
    address: "Bruderhalde 21, Titisee-Neustadt",
    lat: 47.9008,
    lng: 8.1513,
    parking: true,
  },
];