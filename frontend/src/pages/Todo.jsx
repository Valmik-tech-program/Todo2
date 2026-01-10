import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { PencilIcon, TrashIcon, PlusIcon } from "@heroicons/react/24/outline";

export default function Todo() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const fetchTodos = async () => {
    const res = await api.get("/todos");
    setTodos(res.data);
  };

  const addTodo = async () => {
    if (!text.trim()) return;
    await api.post("/todos", { text });
    setText("");
    fetchTodos();
  };

  const updateTodo = async (id) => {
    const newText = prompt("Update todo");
    if (!newText) return;
    await api.put(`/todos/${id}`, { text: newText });
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await api.delete(`/todos/${id}`);
    fetchTodos();
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    if (!token) {
      navigate("/login");
      return;
    }
    if (userData) {
      setUser(JSON.parse(userData));
    }
    fetchTodos();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0C172C] to-[#081225] text-white">

      {/* 🔹 Navbar */}
      <nav className="flex justify-between items-center px-4 sm:px-6 py-4 border-b border-gray-700">
        <h1 className="text-xl sm:text-2xl font-semibold text-purple-400">
          Todo List
        </h1>
        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-400 px-3 sm:px-4 py-2 rounded text-sm"
        >
          Logout
        </button>
      </nav>

      {/* 🔹 Content */}
      <div className="max-w-2xl mx-auto p-4 sm:p-6">

        {/* Add Todo */}
        <div className="flex gap-2 sm:gap-3 mb-6">
          <input
            value={text}
            placeholder="New Todo"
            onChange={(e) => setText(e.target.value)}
            className="flex-1 bg-transparent border-b border-gray-500 focus:border-white py-2 outline-none text-base"
          />
          <button
            onClick={addTodo}
            className="bg-purple-600 hover:bg-purple-500 p-2 rounded flex-shrink-0"
          >
            <PlusIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Todo List */}
        <ul className="space-y-3 sm:space-y-4">
          {todos.map((todo) => (
            <li
              key={todo._id}
              className="flex justify-between items-center bg-[#0E1A33] px-3 sm:px-4 py-3 rounded"
            >
              <span className="flex-1 pr-2 text-sm sm:text-base">
                {todo.text}
                {user?.role === 'admin' && todo.userId && (
                  <span className="text-gray-400 ml-2">({todo.userId.name})</span>
                )}
              </span>

              <div className="flex gap-2 sm:gap-3 flex-shrink-0">
                <button
                  onClick={() => updateTodo(todo._id)}
                  className="text-blue-400 hover:text-blue-300 p-1"
                >
                  <PencilIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>

                <button
                  onClick={() => deleteTodo(todo._id)}
                  className="text-red-400 hover:text-red-300 p-1"
                >
                  <TrashIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}
