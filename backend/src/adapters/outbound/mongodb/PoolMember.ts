const mongoose = require("mongoose");

const PoolMemberSchema = new mongoose.Schema({
  poolId: String,
  shipId: String,
  cb_before: Number,
  cb_after: Number
});

export default mongoose.model("PoolMember", PoolMemberSchema);