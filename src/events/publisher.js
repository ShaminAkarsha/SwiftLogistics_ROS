import amqp from "amqplib";

const publish = async (topic, message) => {
  const conn = await amqp.connect("amqp://localhost");
  const channel = await conn.createChannel();
  await channel.assertExchange("ros-exchange", "topic", { durable: true });
  channel.publish("ros-exchange", topic, Buffer.from(JSON.stringify(message)));
  console.log(`Published to ${topic}:`, message);
  await channel.close();
  await conn.close();
};

export default { publish };
