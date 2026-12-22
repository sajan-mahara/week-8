import mongoose from "mongoose";
import Task from "../models/Task.js";

export async function getTasks(req, res, next) {
  try {
    const tasks = await Task.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json({ tasks });
  } catch (err) { next(err); }
}
export async function createTask(req, res, next) {
  try {
    const { title, description = "", dueDate } = req.body;
    if (!title?.trim() || !dueDate) return res.status(400).json({ message: "A title and due date are required." });
    if (Number.isNaN(Date.parse(dueDate))) return res.status(400).json({ message: "Enter a valid due date." });
    const task = await Task.create({ user: req.userId, title: title.trim(), description, dueDate });
    res.status(201).json({ message: "Task added to your list.", task });
  } catch (err) { next(err); }
}
export async function updateTask(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid task ID." });
    const allowed = ["title", "description", "dueDate", "isCompleted"];
    const updates = {};
    for (const key of allowed) if (req.body[key] !== undefined) updates[key] = req.body[key];
    if (updates.title !== undefined && !String(updates.title).trim())
      return res.status(400).json({ message: "Task title cannot be empty." });
    if (updates.title !== undefined) updates.title = String(updates.title).trim();
    if (updates.dueDate !== undefined && Number.isNaN(Date.parse(updates.dueDate)))
      return res.status(400).json({ message: "Enter a valid due date." });
    if (updates.isCompleted !== undefined && typeof updates.isCompleted !== "boolean")
      return res.status(400).json({ message: "isCompleted must be true or false." });
    const task = await Task.findOneAndUpdate({ _id: req.params.id, user: req.userId }, updates,
      { new: true, runValidators: true });
    if (!task) return res.status(404).json({ message: "Task was not found." });
    res.json({ message: "Task details updated.", task });
  } catch (err) { next(err); }
}
export async function deleteTask(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid task ID." });
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!task) return res.status(404).json({ message: "Task was not found." });
    res.json({ message: "Task removed from your list." });
  } catch (err) { next(err); }
}
