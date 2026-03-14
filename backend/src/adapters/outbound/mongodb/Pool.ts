const mongoose = require("mongoose");

const PoolSchema = new mongoose.Schema({
  year: Number,
  created_at: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Pool", PoolSchema);