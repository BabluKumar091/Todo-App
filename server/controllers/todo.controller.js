import Todo from "../models/Todo.js";

export const createTodo = async (req, res) => {
  const todo = await Todo.create({
    ...req.body,
    userId: req.userId,
  });

  res.status(201).json(todo);
};

export const getTodos = async (req, res) => {
  const { boardId } = req.params;
  const { completed, search } = req.query;

  const query = { boardId, userId: req.userId };

  if (completed !== undefined) {
    query.completed = completed === "true";
  }

  if (search) {
    query.title = { $regex: search, $options: "i" };
  }

  const todos = await Todo.find(query).sort({ createdAt: -1 });
  res.json(todos);
};

export const updateTodo = async (req, res) => {
  const todo = await Todo.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    req.body,
    { new: true }
  );

  if (!todo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  res.json(todo);
};

export const deleteTodo = async (req, res) => {
  const todo = await Todo.findOneAndDelete({
    _id: req.params.id,
    userId: req.userId,
  });

  if (!todo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  res.json({ message: "Todo deleted" });
};
