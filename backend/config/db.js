
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI;

    console.log("----- MONGODB DIAGNOSTICS -----");
    console.log("Variable exists:", Boolean(uri));
    console.log("URI length:", uri?.length);
    console.log("Correct prefix:", uri?.startsWith("mongodb+srv://") || uri?.startsWith("mongodb://"));
    console.log("Contains placeholder:", /<db_password>|YOUR_PASSWORD|YOUR_ACTUAL_PASSWORD/.test(uri || ""));
    console.log("Contains whitespace:", /\s/.test(uri || ""));
    console.log("Contains quotes:", /^["']|["']$/.test(uri || ""));
    console.log("-------------------------------");

    if (!uri) {
      throw new Error("MONGODB_URI is missing");
    }

    const connection = await mongoose.connect(uri.trim());

    console.log(`MongoDB connected: ${connection.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
