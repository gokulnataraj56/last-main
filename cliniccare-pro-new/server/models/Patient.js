const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    age: { type: Number, required: true },

    gender: { type: String, required: true },

    phone: { type: String, required: true },

    address: String,

    // VITALS
    weight: Number,
    spo2: Number,

    bp: String,        // example: 120/80

    pulse: Number,

    rbs: Number,      // optional

    drugAddiction: String, // optional (Yes/No or description)

    comment: String, // optional doctor note

    // AUTO DATE & TIME
    visitDate: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Patient", patientSchema);
