const Treatment = require("../models/Treatment");

exports.addTreatment = async (req, res) => {
  try {
    const treatment = new Treatment(req.body);
    const saved = await treatment.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getTreatments = async (req, res) => {
  try {
    const treatments = await Treatment.find().sort({ startDate: -1 });
    res.status(200).json(treatments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
