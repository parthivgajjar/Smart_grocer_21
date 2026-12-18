const mongoose = require("mongoose");

// Connects to MongoDB Atlas using the MONGO_URI from the .env file
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Atlas connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1); // stop the server if the database is not reachable
  }
};

module.exports = connectDB;
