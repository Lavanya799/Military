
const mongoose = require('mongoose');
const AssetSchema = new mongoose.Schema({
  assetName: String,
  type: String,
  quantity: Number,
  base: String
});
module.exports = mongoose.model('Asset', AssetSchema);
