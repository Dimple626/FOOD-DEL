
import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://ec23136_db_user:1HXp9LAVLCqvItsv@cluster0.nh9ifjv.mongodb.net/food-del"
    );

    console.log("Connected to MongoDB");

  } catch (error) {
    console.log("Database connection error:", error);
  }
};