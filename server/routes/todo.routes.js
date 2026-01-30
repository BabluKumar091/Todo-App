import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import {
  createTodo,
  getTodos,
  updateTodo,
  deleteTodo,
} from "../controllers/todo.controller.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", createTodo);
router.get("/:boardId", getTodos);
router.put("/:id", updateTodo);
router.delete("/:id", deleteTodo);

export default router;
