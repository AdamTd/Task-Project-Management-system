import dotenv from "dotenv";
import { mongo } from "mongoose";

dotenv.config();

const config = {
  port: process.env.PORT || 5000,
  MONGO_URL: process.env.MONGO_URL,
};

export default config;
