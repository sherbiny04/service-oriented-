const mongoose = require("mongoose");

const connectDB = async () => {
  const uri =
    process.env.MONGODB_URI ||
    process.env.MONGODB_URL ||
    "mongodb://127.0.0.1:27017/service_oriented";

  await mongoose.connect(uri, { dbName: "service_oriented" });
  console.log("Connected to MongoDB");
};

module.exports = connectDB;
