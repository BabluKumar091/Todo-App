import Board from "../models/Board.js";

export const createBoard = async (req, res) => {
  const board = await Board.create({
    name: req.body.name,
    userId: req.userId,
  });

  res.status(201).json(board);
};

export const getBoards = async (req, res) => {
  const boards = await Board.find({ userId: req.userId });
  res.json(boards);
};

export const deleteBoard = async (req, res) => {
  const board = await Board.findOneAndDelete({
    _id: req.params.id,
    userId: req.userId,
  });

  if (!board) {
    return res.status(404).json({ message: "Board not found" });
  }

  res.json({ message: "Board deleted" });
};
