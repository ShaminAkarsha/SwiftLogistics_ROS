import express from "express";
import bodyParser from "body-parser";
import rosController from "./controllers/rosController.js";

const app = express();
app.use(bodyParser.json());

app.post("/optimize", rosController.optimizeRoute);

app.listen(5002, () => console.log("ROS Adapter running on port 5002"));
 