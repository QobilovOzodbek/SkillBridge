// src/pages/StudentPortfolio.jsx
import { useState, useEffect } from "react";
// Linkedin va Github lucide-react'dan olib tashlangan, shuning uchun Link ishlatamiz
import {
  Download,
  Share2,
  Mail,
  Link as LinkIcon,
  Briefcase,
  Globe,
} from "lucide-react";
import { getUsers } from "../data/mockDb";

const StudentPortfolio = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const localUser = JSON.parse(localStorage.getItem("currentUser"));
    if (localUser) {
      const allUsers = getUsers();
      setUser(allUsers.find((u) => u.username === localUser.username));
    }
  }, []);

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      {/* Portfolio Header */}
      <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-slate-100 mb-6 text-center">
        <div className="w-28 h-28 bg-indigo-600 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-black shadow-xl shadow-indigo-200">
          {user.name.charAt(0)}
        </div>
        <h1 className="text-4xl font-black text-slate-900 mb-2">{user.name}</h1>
        <p className="text-slate-500 font-medium text-lg mb-8">
          Software Engineer | Dasturchi
        </p>

        <div className="flex justify-center gap-4">
          <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all">
            <Download size={20} /> PDF yuklash
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-indigo-50 text-indigo-700 rounded-xl font-bold hover:bg-indigo-100 transition-all">
            <Share2 size={20} /> Bo'lishish
          </button>
        </div>
      </div>

      {/* Portfolio Body */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-black text-slate-900 mb-4">Haqida</h2>
            <p className="text-slate-600 leading-relaxed text-lg">
              Men {Object.keys(user.portfolio.skills).join(", ")}{" "}
              texnologiyalarida tajribaga ega dasturchiman. Murakkab vazifalarni
              yechishni, zamonaviy arxitektura qurishni va jamoa bilan samarali
              ishlashni yoqtiraman.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h2 className="text-xl font-black text-slate-900 mb-6">
              Bog'lanish
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-600 font-medium">
                <Mail className="text-indigo-600" size={20} /> {user.username}
                @gmail.com
              </div>
              <div className="flex items-center gap-3 text-slate-600 font-medium">
                <Globe className="text-indigo-600" size={20} /> Portfolio
                sahifasi
              </div>
              <div className="flex items-center gap-3 text-slate-600 font-medium">
                <LinkIcon className="text-indigo-600" size={20} />{" "}
                linkedin.com/in/profile
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentPortfolio;
