import mongoose from "mongoose";
import config from "./src/config/config.js";
import app from "./app.js";

async function startServer() {
  try {
    await mongoose.connect(config.MONGO_URL);
    console.log("Connected to MongoDB");

    app.listen(config.port, () => {
      console.log(`Server is running on port ${config.port}`);
    });
  } catch (error) {
    console.error("❌ server startup failed:", error);
    process.exit(1);
  }
}

startServer();