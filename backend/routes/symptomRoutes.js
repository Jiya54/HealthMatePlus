const express = require("express");
const router = express.Router();
const {
  createSymptom,
  getAllSymptoms,
} = require("../controllers/symptomController");

router.post("/", createSymptom);       // POST /api/symptoms
router.get("/", getAllSymptoms);       // GET /api/symptoms

module.exports = router;
