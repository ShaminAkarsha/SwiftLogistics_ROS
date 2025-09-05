import rosService from "../services/rosService.js";

const optimizeRoute = async (req, res) => {
  try {
    const result = await rosService.calculateRoute(req.body);
    res.json(result);
  } catch (err) {
    console.error("ROS error:", err);
    res.status(500).json({ error: "Route optimization failed" });
  }
};

export default { optimizeRoute };
