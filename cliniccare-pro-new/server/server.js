const express = require("express");
const connectDB = require("./config/db");

const app = express();

// connect database
connectDB();

// middleware
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("ClinicCare Backend Running");
});

// start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
