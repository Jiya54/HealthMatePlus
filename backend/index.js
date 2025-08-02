const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const symptomRoutes = require("./routes/symptomRoutes");

dotenv.config();

const app = express();
app.use(express.json()); // for parsing JSON bodies

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

const treatmentRoutes = require("./routes/treatments");

// ROUTES
app.use("/api/symptoms", symptomRoutes);
app.use("/api/treatments", treatmentRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
