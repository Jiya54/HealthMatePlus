const express = require("express");
const router = express.Router();
const {
  addTreatment,
  getTreatments,
} = require("../controllers/treatmentController");

router.post("/", addTreatment);      // POST /api/treatments
router.get("/", getTreatments);      // GET /api/treatments

module.exports = router;
