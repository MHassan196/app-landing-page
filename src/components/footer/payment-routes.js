// Cities on the footer globe and the payment routes between them. The feed
// shows these routes in order. Names come from i18n (footer.cities.<id>);
// amounts are placeholder values.
export const CITIES = [
  { id: "newYork", lat: 40.7, lon: -74 },
  { id: "london", lat: 51.5, lon: -0.1 },
  { id: "lagos", lat: 6.5, lon: 3.4 },
  { id: "dubai", lat: 25.2, lon: 55.3 },
  { id: "karachi", lat: 24.9, lon: 67 },
  { id: "singapore", lat: 1.3, lon: 103.8 },
  { id: "tokyo", lat: 35.7, lon: 139.7 },
  { id: "saoPaulo", lat: -23.5, lon: -46.6 },
  { id: "sydney", lat: -33.9, lon: 151.2 },
  { id: "berlin", lat: 52.5, lon: 13.4 },
  { id: "mexicoCity", lat: 19.4, lon: -99.1 },
  { id: "nairobi", lat: -1.3, lon: 36.8 },
];

// [from, to] as indexes into CITIES.
export const ROUTES = [[1, 2], [0, 1], [3, 4], [9, 3], [5, 6], [1, 9], [11, 3], [0, 10], [7, 2], [4, 5]];

export const AMOUNTS = ["$1,240", "€860", "£2,100", "$540", "¥98,000", "AED 3,200", "$4,750", "₨ 85,000", "€1,320", "$990"];
