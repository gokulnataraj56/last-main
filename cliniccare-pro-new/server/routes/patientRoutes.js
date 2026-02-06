const express = require("express");
const router = express.Router();
const Patient = require("../models/Patient");

router.post("/", async (req, res) => {
  console.log("REQ BODY:", req.body);

  const { name, age, gender, phone } = req.body;

  const patient = await Patient.create({
    name,
    age,
    gender,
    phone
  });

  res.status(201).json(patient);
});

router.get("/", async (req, res) => {
  const patients = await Patient.find();
  res.json(patients);
});

module.exports = router;
