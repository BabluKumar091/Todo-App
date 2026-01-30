const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <div className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow transition-shadow">
      <div className="flex items-center gap-3">
        <button
          onClick={() => onToggle(todo)}
          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
            todo.completed
              ? "bg-green-500 border-green-500"
              : "border-gray-300 hover:border-green-400"
          }`}
        >
          {todo.completed && (
            <span className="text-white text-xs">✓</span>
          )}
        </button>
        <span
          className={`${
            todo.completed
              ? "line-through text-gray-400"
              : "text-gray-700"
          } cursor-pointer`}
          onClick={() => onToggle(todo)}
        >
          {todo.title}
        </span>
      </div>

      <button
        onClick={() => onDelete(todo._id)}
        className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-full transition"
        title="Delete todo"
      >
        ×
      </button>
    </div>
  );
};

export default TodoItem;