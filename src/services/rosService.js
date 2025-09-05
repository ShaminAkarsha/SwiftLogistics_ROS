import googleClient from "../integrations/googleClient.js";
import publisher from "../events/publisher.js";

const calculateRoute = async ({ origin, destinations, orderId, driverId }) => {
  // Call Google Maps API
  const route = await googleClient.getRoute(origin, destinations);

  // Create event payload
  const event = { orderId, driverId, route };

  // Publish to message broker (RabbitMQ/Kafka)
  await publisher.publish("route.assigned", event);

  return event;
};

export default { calculateRoute };
