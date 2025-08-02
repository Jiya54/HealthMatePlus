const mongoose = require("mongoose");

const treatmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  dosage: String,
  startDate: Date,
  endDate: Date,
  notes: String,
  ongoing: { type: Boolean, default: true },
});

module.exports = mongoose.model("Treatment", treatmentSchema);
