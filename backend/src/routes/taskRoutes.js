import { Router } from "express";
import { protect } from "../middleware/auth.js";
import { getTasks, createTask, updateTask, deleteTask } from "../controllers/taskController.js";
const router = Router();
router.use(protect);
router.route("/").get(getTasks).post(createTask);
router.route("/:id").put(updateTask).patch(updateTask).delete(deleteTask);
export default router;
