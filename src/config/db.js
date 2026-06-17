const mongoose = require("mongoose");
const seedAdmin = require("./seedAdmin");

const connectDB = async () => {
  try {
    console.log(process.env.MONGO_URI , "mongo url");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
    await seedAdmin();
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
