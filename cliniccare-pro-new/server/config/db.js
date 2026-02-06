const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://gokulnataraj56:a12345678A@cluster-clinic1.wle4eba.mongodb.net/cliniccare?retryWrites=true&w=majority"
    );

    console.log("MongoDB Atlas Connected");
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
