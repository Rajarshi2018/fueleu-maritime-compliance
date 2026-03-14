import mongoose from "mongoose";

const RouteSchema = new mongoose.Schema({
  routeId: String,
  year: Number,
  ghgIntensity: Number,
  fuelConsumption: Number,
  isBaseline: Boolean
});

export default mongoose.model("Route", RouteSchema);