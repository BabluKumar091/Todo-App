import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/apiClient";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";

const Board = () => {
  const { id } = useParams();
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchTodos = async () => {
    try {
      const res = await api.get(`/todos/${id}?completed=${filter}`);
      setTodos(res.data);
    } catch (err) {
      toast.error("Failed to fetch todos");
    }
  };

  useEffect(() => {
    fetchTodos();
  }, [filter]);

  const addTodo = async () => {
    if (!title.trim()) {
      return toast.error("Please enter a todo");
    }
    
    setLoading(true);
    try {
      await api.post("/todos", { title, boardId: id });
      toast.success("Todo added");
      setTitle("");
      fetchTodos();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add todo");
    } finally {
      setLoading(false);
    }
  };

  const toggleTodo = async (todo) => {
    try {
      await api.put(`/todos/${todo._id}`, { completed: !todo.completed });
      fetchTodos();
    } catch (err) {
      toast.error("Failed to update todo");
    }
  };

  const deleteTodo = async (id) => {
    if (!window.confirm("Are you sure you want to delete this todo?")) return;
    
    try {
      await api.delete(`/todos/${id}`);
      toast.success("Todo deleted");
      fetchTodos();
    } catch (err) {
      toast.error("Failed to delete todo");
    }
  };

  const pendingCount = todos.filter(t => !t.completed).length;
  const completedCount = todos.filter(t => t.completed).length;

  return (
    <>
      <Navbar />
      <div className="p-6 max-w-3xl mx-auto">
        {/* Add Todo Form */}
        <div className="bg-white p-5 rounded-xl shadow border border-gray-200 mb-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Add New Todo</h2>
          <div className="flex gap-3">
            <input 
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to be done?"
              onKeyDown={(e) => e.key === 'Enter' && addTodo()}
            />
            <button 
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg transition duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
              onClick={addTodo}
              disabled={loading}
            >
              {loading ? "Adding..." : "Add Todo"}
            </button>
          </div>
        </div>

        {/* Stats and Filters */}
        <div className="flex flex-wrap items-center justify-between mb-6">
          <div className="flex gap-4 mb-4 md:mb-0">
            <div className="bg-blue-50 px-4 py-2 rounded-lg">
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-xl font-bold text-blue-600">{todos.length}</p>
            </div>
            <div className="bg-yellow-50 px-4 py-2 rounded-lg">
              <p className="text-sm text-gray-600">Pending</p>
              <p className="text-xl font-bold text-yellow-600">{pendingCount}</p>
            </div>
            <div className="bg-green-50 px-4 py-2 rounded-lg">
              <p className="text-sm text-gray-600">Completed</p>
              <p className="text-xl font-bold text-green-600">{completedCount}</p>
            </div>
          </div>
          
          <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
            <button 
              onClick={() => setFilter("")}
              className={`px-4 py-2 rounded-md transition ${filter === "" ? "bg-white shadow" : "hover:bg-gray-200"}`}
            >
              All
            </button>
            <button 
              onClick={() => setFilter(false)}
              className={`px-4 py-2 rounded-md transition ${filter === "false" ? "bg-white shadow" : "hover:bg-gray-200"}`}
            >
              Pending
            </button>
            <button 
              onClick={() => setFilter(true)}
              className={`px-4 py-2 rounded-md transition ${filter === "true" ? "bg-white shadow" : "hover:bg-gray-200"}`}
            >
              Completed
            </button>
          </div>
        </div>

        {/* Todo List */}
        {todos.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl shadow border border-gray-200">
            <div className="text-gray-400 mb-3">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-xl font-medium text-gray-700 mb-2">No todos yet</h3>
            <p className="text-gray-500">Add your first todo to get started</p>
          </div>
        ) : (
          <div className="space-y-3">
            {todos.map((t) => (
              <div key={t._id} className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow transition-shadow">
                <div className="flex items-center gap-3 flex-1">
                  <button
                    onClick={() => toggleTodo(t)}
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      t.completed
                        ? "bg-green-500 border-green-500"
                        : "border-gray-300 hover:border-green-400"
                    }`}
                  >
                    {t.completed && (
                      <span className="text-white text-xs">✓</span>
                    )}
                  </button>
                  <span
                    className={`${
                      t.completed
                        ? "line-through text-gray-400"
                        : "text-gray-700"
                    } cursor-pointer flex-1`}
                    onClick={() => toggleTodo(t)}
                  >
                    {t.title}
                  </span>
                </div>

                <button
                  onClick={() => deleteTodo(t._id)}
                  className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-full transition ml-3"
                  title="Delete todo"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Board;