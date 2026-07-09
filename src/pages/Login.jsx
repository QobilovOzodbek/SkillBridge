// src/pages/Login.jsx
import { useState, useEffect } from "react";
import { User, Lock, BrainCircuit, AlertCircle, RefreshCw } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { initDB, loginUser } from "../data/mockDb";

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    initDB();
    localStorage.removeItem("currentUser");
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = loginUser(username, password);

    if (result.success) {
      localStorage.setItem("currentUser", JSON.stringify(result.user));

      // YANGILANGAN QISM: Endi 3 ta rolni ham taniydi!
      if (result.user.role === "employer") {
        navigate("/employer");
      } else if (result.user.role === "teacher") {
        navigate("/teacher");
      } else {
        navigate("/student");
      }
    } else {
      setError(result.error);
    }
  };

  const handleResetDB = () => {
    localStorage.clear();
    initDB();
    alert("Baza to'liq yangilandi! Endi bemalol kiring.");
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="mb-8 flex items-center">
        <BrainCircuit className="w-10 h-10 text-indigo-600 mr-3" />
        <span className="text-3xl font-black text-slate-900">
          SkillBridge AI
        </span>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full border border-slate-100">
        <h2 className="text-2xl font-bold text-center mb-2">Tizimga kirish</h2>
        <p className="text-center text-sm text-slate-500 mb-6">
          Demo: teacher / 123
        </p>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-xl flex items-center text-sm">
            <AlertCircle className="w-5 h-5 mr-2" /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 mb-6">
          <div className="relative">
            <User className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
            <input
              type="text"
              required
              placeholder="Login"
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-600"
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
            <input
              type="password"
              required
              placeholder="Parol"
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-600"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors"
          >
            Kirish
          </button>
        </form>

        <div className="pt-6 border-t border-slate-100 space-y-4">
          <p className="text-center text-sm text-gray-500">
            Hisobingiz yo'qmi?{" "}
            <Link to="/register" className="text-indigo-600 font-bold">
              Ro'yxatdan o'tish
            </Link>
          </p>
          <button
            onClick={handleResetDB}
            className="w-full py-2.5 bg-red-50 text-red-600 font-bold rounded-xl hover:bg-red-100 transition-colors flex items-center justify-center gap-2 text-sm"
          >
            <RefreshCw className="w-4 h-4" /> Bazani Tozalash (Fix)
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
