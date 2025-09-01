import express from "express";
import Task from "../models/Task.js";

const router = express.Router();

// GET /tasks -> list all tasks
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST /tasks -> create a task
router.post("/", async (req, res) => {
  try {
    const { title } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ error: "Title is required" });
    }
    const task = await Task.create({ title: title.trim() });
    res.status(201).json(task);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// DELETE /tasks/:id -> delete a task
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Task.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ error: "Task not found" });
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// PATCH /tasks/:id -> toggle or set completed
router.patch("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // optional explicit status
    const task = await Task.findById(id);
    if (!task) return res.status(404).json({ error: "Task not found" });

    if (status === "pending" || status === "completed") {
      task.status = status;
    } else {
      task.status = task.status === "completed" ? "pending" : "completed";
    }
    await task.save();
    res.json(task);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;
