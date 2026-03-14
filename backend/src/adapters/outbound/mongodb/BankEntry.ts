const mongoose = require("mongoose");

const BankEntrySchema = new mongoose.Schema({
  shipId: String,
  year: Number,
  amount_gco2eq: Number
});

export default mongoose.model("BankEntry", BankEntrySchema);