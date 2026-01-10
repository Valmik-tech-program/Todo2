import express from "express";
import Todo from "../models/Todo.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", auth, async (req, res) => {
  const todo = await Todo.create({
    text: req.body.text,
    userId: req.userId,
  });
  res.json(todo);
});

router.get("/", auth, async (req, res) => {
  let todos;
  if (req.userRole === 'admin') {
    todos = await Todo.find().populate('userId', 'name');
  } else {
    todos = await Todo.find({ userId: req.userId });
  }
  res.json(todos);
});

router.put("/:id", auth, async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  if (!todo) return res.status(404).json("Todo not found");

  if (req.userRole !== 'admin' && todo.userId.toString() !== req.userId) {
    return res.status(403).json("Forbidden");
  }

  await Todo.findByIdAndUpdate(req.params.id, { text: req.body.text });
  res.json("Updated");
});

router.delete("/:id", auth, async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  if (!todo) return res.status(404).json("Todo not found");

  if (req.userRole !== 'admin' && todo.userId.toString() !== req.userId) {
    return res.status(403).json("Forbidden");
  }

  await Todo.findByIdAndDelete(req.params.id);
  res.json("Deleted");
});

export default router;
