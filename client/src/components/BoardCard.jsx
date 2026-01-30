import { useNavigate } from "react-router-dom";

const BoardCard = ({ board, onDelete }) => {
  const navigate = useNavigate();

  return (
    <div className="p-4 rounded shadow bg-white flex flex-col justify-between">
      <h3 className="text-lg font-medium text-gray-800">
        {board.name}
      </h3>

      <div className="flex gap-2 mt-4">
        <button
          onClick={() => navigate(`/board/${board._id}`)}
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-1 rounded"
        >
          Open
        </button>

        <button
          onClick={() => onDelete(board._id)}
          className="flex-1 bg-red-500 hover:bg-red-600 text-white py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default BoardCard;
