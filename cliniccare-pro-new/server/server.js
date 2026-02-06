const express = require("express");
const connectDB = require("./config/db");
const patientRoutes = require("./routes/patientRoutes");

const app = express();
connectDB();

// 🔴 THIS LINE IS NON-NEGOTIABLE
app.use(express.json());

app.use("/api/patients", patientRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
