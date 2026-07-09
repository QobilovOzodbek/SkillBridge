// src/pages/Register.jsx
import { useState } from "react";
import { User, Lock, Briefcase, BrainCircuit, AlertCircle } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../data/mockDb";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    role: "student",
  });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = registerUser(formData);

    if (result.success) {
      // Ro'yxatdan o'tgach, darhol profiliga kiritamiz
      localStorage.setItem("currentUser", JSON.stringify(result.user));
      navigate(result.user.role === "employer" ? "/employer" : "/student");
    } else {
      setError(result.error);
    }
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
        <h2 className="text-2xl font-bold text-center mb-6">
          Yangi hisob ochish
        </h2>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-xl flex items-center text-sm">
            <AlertCircle className="w-5 h-5 mr-2" /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <User className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
            <input
              type="text"
              required
              placeholder="Login yarating"
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-600"
              onChange={(e) =>
                setFormData({ ...formData, username: e.target.value })
              }
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
            <input
              type="password"
              required
              placeholder="Parol yarating"
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-600"
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
          </div>

          <div className="relative">
            <Briefcase className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
            <select
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-600 appearance-none"
              onChange={(e) =>
                setFormData({ ...formData, role: e.target.value })
              }
            >
              <option value="student">Men Talabaman (Ish qidiraman)</option>
              <option value="employer">
                Men Ish beruvchiman (Xodim qidiraman)
              </option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors"
          >
            Ro'yxatdan o'tish
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Hisobingiz bormi?{" "}
          <Link to="/login" className="text-indigo-600 font-bold">
            Kirish
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
