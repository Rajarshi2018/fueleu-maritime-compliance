const mongoose = require("mongoose");

const ShipComplianceSchema = new mongoose.Schema({
  shipId: String,
  year: Number,
  cb_gco2eq: Number
});

export default mongoose.model("ShipCompliance", ShipComplianceSchema);