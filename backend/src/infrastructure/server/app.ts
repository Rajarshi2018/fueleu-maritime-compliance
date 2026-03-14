import express from "express";
import cors from "cors";
import { connectDB } from "../db/mongo";
import routes from "./routes";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", routes);

connectDB();

app.get("/", (req, res) => {
  res.send("FuelEU API running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});