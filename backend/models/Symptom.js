const mongoose = require("mongoose");

const symptomSchema = new mongoose.Schema({
  date: {
    type: Date,
    default: Date.now,
  },
  symptoms: {
    type: [String], // e.g. ['fever', 'nausea']
    required: true,
  },
  painLevel: {
    type: Number, // 1–10
    required: true,
  },
  mood: {
    type: String, // e.g. 'happy', 'sad', 'anxious'
    default: "neutral",
  },
  notes: String,
});

module.exports = mongoose.model("Symptom", symptomSchema);
