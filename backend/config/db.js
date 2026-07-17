const mongoose = require("mongoose");

const connectDB = async () => {
  const { MONGO_URI } = process.env;

  if (!MONGO_URI || typeof MONGO_URI !== "string") {
    console.error(
      "MongoDB connection error: MONGO_URI is not defined. Create a .env file in backend or set MONGO_URI in your environment."
    );
    process.exit(1);
  }

  console.log("Using MongoDB URI from environment:", MONGO_URI.startsWith("mongodb+srv:") ? "Atlas" : "Local");

  try {
    const conn = await mongoose.connect(MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    if (error.message.toLowerCase().includes("bad auth")) {
      console.error(
        "MongoDB Atlas auth failed. Verify your MONGO_URI username/password, database user role, and Atlas network access."
      );
    }
    process.exit(1);
  }
};

module.exports = connectDB;
