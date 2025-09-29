import express from "express";
import errorMiddleware from "./src/middleware/errorMiddleware.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello, Task Project Management!");
});

// Global Error Handling Middleware
app.use(errorMiddleware);
export default app;
