import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import morgan from "morgan";
import tasksRouter from "./routes/tasks.js";

const app = express();

// Basic config
const PORT = 4000;
const MONGO_URI = "mongodb://localhost:27017/taskflow_manager";

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/tasks", tasksRouter);

app.get("/", (req, res) => {
  res.json({ ok: true, service: "TaskFlow Manager API" });
});

// Start server after DB connects
mongoose
  .connect(MONGO_URI, { dbName: MONGO_URI.split('/').pop() })
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });
