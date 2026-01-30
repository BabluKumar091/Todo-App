import { useEffect, useState } from "react";
import api from "../api/apiClient";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Dashboard = () => {
  const [boards, setBoards] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const fetchBoards = async () => {
    try {
      const res = await api.get("/boards");
      setBoards(res.data);
    } catch (err) {
      toast.error("Failed to fetch boards");
    }
  };

  useEffect(() => {
    fetchBoards();
  }, []);

  const createBoard = async () => {
    if (!name.trim()) {
      return toast.error("Please enter a board name");
    }
    
    setLoading(true);
    try {
      await api.post("/boards", { name });
      toast.success("Board created successfully");
      setName("");
      fetchBoards();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create board");
    } finally {
      setLoading(false);
    }
  };

  const deleteBoard = async (id) => {
    if (!window.confirm("Are you sure you want to delete this board?")) return;
    
    try {
      await api.delete(`/boards/${id}`);
      toast.success("Board deleted successfully");
      fetchBoards();
    } catch (err) {
      toast.error("Failed to delete board");
    }
  };

  return (
    <>
      <Navbar />
      <div className="p-6 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">My Boards</h1>
          <p className="text-gray-600 mt-1">Create and manage your task boards</p>
        </div>

        {/* Create Board Form */}
        <div className="bg-white p-5 rounded-xl shadow border border-gray-200 mb-8">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Create New Board</h2>
          <div className="flex gap-3">
            <input 
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter board name"
              onKeyDown={(e) => e.key === 'Enter' && createBoard()}
            />
            <button 
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg transition duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
              onClick={createBoard}
              disabled={loading}
            >
              {loading ? "Creating..." : "Create Board"}
            </button>
          </div>
        </div>

        {/* Boards Grid */}
        {boards.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl shadow border border-gray-200">
            <div className="text-gray-400 mb-3">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-xl font-medium text-gray-700 mb-2">No boards yet</h3>
            <p className="text-gray-500">Create your first board to get started</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {boards.map((b) => (
              <div key={b._id} className="bg-white p-5 rounded-xl shadow border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">{b.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Created: {new Date(b.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <button 
                    onClick={() => deleteBoard(b._id)}
                    className="text-gray-400 hover:text-red-500 p-1 rounded-full hover:bg-red-50 transition"
                    title="Delete board"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
                <button 
                  className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 font-medium py-2.5 px-4 rounded-lg transition duration-200 flex items-center justify-center gap-2"
                  onClick={() => navigate(`/board/${b._id}`)}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  Open Board
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Dashboard;