import mongoose from "mongoose";
import { DB_URI } from "../config/config.service";

const connectionDB = async () => {
  try {

    const connection = await mongoose.connect(DB_URI as string, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`Mongoose connected to DB ${connection.connection.host}`);
  } catch (error) {
    console.log(`Error connecting to MongoDB: ${(error as Error).message}`);

  }
};

export default connectionDB;
