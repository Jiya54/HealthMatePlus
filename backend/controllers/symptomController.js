const Symptom = require("../models/Symptom");

// POST: Add a new symptom entry
exports.createSymptom = async (req, res) => {
  try {
    const symptom = new Symptom(req.body);
    const saved = await symptom.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// GET: Fetch all entries
exports.getAllSymptoms = async (req, res) => {
  try {
    const symptoms = await Symptom.find().sort({ date: -1 });
    res.status(200).json(symptoms);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
