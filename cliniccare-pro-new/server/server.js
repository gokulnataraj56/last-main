const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const patientRoutes = require("./routes/patientRoutes");

const app = express();

// DB
connectDB();

// 🔥 CORS FIX (THIS LINE SOLVES EVERYTHING)
app.use(cors());

// middlewares
app.use(express.json());

// routes
app.use("/api/patients", patientRoutes);

// test route
app.get("/", (req, res) => {
  res.send("ClinicCare Backend Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
