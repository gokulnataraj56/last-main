const express = require("express");
const connectDB = require("./config/db");
const patientRoutes = require("./routes/patientRoutes");

const app = express();
connectDB();

app.use(express.json());

app.use("/api/patients", patientRoutes);
app.use(express.urlencoded({ extended: true }));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
