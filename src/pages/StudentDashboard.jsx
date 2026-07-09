// src/pages/StudentDashboard.jsx
import { useState, useEffect } from "react";
import {
  Trophy,
  Star,
  Target,
  TrendingUp,
  Briefcase,
  ChevronRight,
  BrainCircuit,
  PlayCircle,
  Lock,
} from "lucide-react";
import { getUsers } from "../data/mockDb";

const StudentDashboard = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const localUser = JSON.parse(localStorage.getItem("currentUser"));
    if (localUser) {
      // Xotiradagi emas, bazadagi eng so'nggi ma'lumotni tortib olamiz
      const allUsers = getUsers();
      const dbUser =
        allUsers.find((u) => u.username === localUser.username) || localUser;
      setUser(dbUser);
    }
  }, []);

  if (!user) return null;

  const skills = user.portfolio?.skills || {};
  const hasSkills = Object.keys(skills).length > 0;

  return (
    <div className="max-w-6xl mx-auto pb-10">
      {/* Sarlavha qismi */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 mb-2">
            Salom, {user.name || user.username}! 👋
          </h1>
          <p className="text-slate-500 text-lg">
            Karyerangizni AI yordamida qurishda davom eting.
          </p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
          <PlayCircle className="w-5 h-5" /> Yangi Ko'nikma O'rganish
        </button>
      </div>

      {/* STATISTIKA KARTALARI */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 flex items-center gap-5">
          <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center">
            <Trophy className="w-8 h-8 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-400 mb-1">
              Umumiy Reyting
            </p>
            <h3 className="text-3xl font-black text-slate-900 flex items-center gap-2">
              {user.portfolio?.overall || 0}{" "}
              <Star className="w-6 h-6 fill-yellow-500 text-yellow-500" />
            </h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 flex items-center gap-5">
          <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center">
            <Target className="w-8 h-8 text-indigo-600" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-400 mb-1">
              Tasdiqlangan Ko'nikmalar
            </p>
            <h3 className="text-3xl font-black text-slate-900">
              {Object.keys(skills).length} ta
            </h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 flex items-center gap-5">
          <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center">
            <TrendingUp className="w-8 h-8 text-green-600" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-400 mb-1">
              Profil Ko'rishlar (Haftalik)
            </p>
            <h3 className="text-3xl font-black text-slate-900">24 marta</h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* CHAP TOMON: Tasdiqlangan Ko'nikmalar */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <BrainCircuit className="w-6 h-6 text-indigo-600" /> Mening
                Portfoliom
              </h2>
            </div>

            {!hasSkills ? (
              <div className="text-center py-10 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                <Lock className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-slate-700 mb-2">
                  Hali ko'nikmalar yo'q
                </h3>
                <p className="text-slate-500 mb-4">
                  Birinchi vazifani bajarib, reyting yig'ishni boshlang.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(skills).map(([skill, score]) => (
                  <div
                    key={skill}
                    className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-between group hover:bg-indigo-50 hover:border-indigo-100 transition-colors"
                  >
                    <div>
                      <h4 className="font-bold text-slate-800 text-lg">
                        {skill}
                      </h4>
                      <p className="text-sm text-slate-500">Tasdiqlangan</p>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-black text-indigo-600">
                        {score}
                      </span>
                      <span className="text-sm font-bold text-slate-400 ml-1">
                        ball
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* O'NG TOMON: Faollik va Takliflar */}
        <div className="space-y-6">
          <div className="bg-slate-900 rounded-3xl shadow-sm p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 rounded-full blur-3xl opacity-20 -mr-10 -mt-10"></div>

            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Briefcase className="w-6 h-6 text-yellow-500" /> Karyera
              Takliflari
            </h2>

            {hasSkills ? (
              <div className="space-y-4">
                <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700">
                  <p className="text-xs font-bold text-indigo-400 mb-1">
                    Yangi taklif
                  </p>
                  <h4 className="font-bold text-lg mb-1">TechCorp LLC</h4>
                  <p className="text-slate-400 text-sm mb-3">
                    Sizning React natijalaringiz bo'yicha suhbatga chorlaymiz.
                  </p>
                  <button className="w-full py-2 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-100 transition-colors text-sm">
                    Ko'rib chiqish
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-6">
                <p className="text-slate-400 text-sm">
                  Takliflar olish uchun avval ko'nikmalaringizni tasdiqlang.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
  