import fetch from "node-fetch";
import config from "../config/config.js";

const getRoute = async (origin, destinations) => {
  if (!Array.isArray(destinations) || destinations.length === 0) {
    throw new Error("Invalid destinations: must be a non-empty array");
  }
  console.log("Origin:", origin);
  console.log("Destinations:", destinations);
  console.log("number of destinations:", destinations.length);

  if (
    !origin ||
    typeof origin.lat !== "number" ||
    typeof origin.lon !== "number"
  ) {
    throw new Error("Invalid origin: must have lat and lon properties");
  }
  const dest = destinations[destinations.length - 1];
  const waypoints = destinations
    .slice(0, -1)
    .map((d) => `${d.lat},${d.lon}`)
    .join("|");

  const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${origin.lat},${origin.lon}&destination=${dest.lat},${dest.lon}&waypoints=${waypoints}&key=AIzaSyCu6cXNohk1-pzim7yHvr7fO9vR1Q39pRI`;

  const response = await fetch(url);
  const data = await response.json();
  console.log("api key:", config.GOOGLE_API_KEY);

  if (!data.routes || !data.routes[0]) {
    throw new Error("No route found in Google Maps response");
  }
  const route = data.routes[0];
  return {
    totalDistance: route.legs.map((l) => l.distance.text).join(" + "),
    totalTime: route.legs.map((l) => l.duration.text).join(" + "),
    polyline: route.overview_polyline.points,
  };
};

export default { getRoute };
