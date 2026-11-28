import mongoose from "mongoose";

const connectDB = async () => {
  if (!process.env.URI) {
    throw new Error("Missing required environment variable: URI");
  }

  try {
    await mongoose.connect(process.env.URI);
    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ MongoDB Connection Failed");
    throw error;
  }
};

export default connectDB;
