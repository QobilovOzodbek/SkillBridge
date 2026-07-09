// src/pages/EmployerSaved.jsx
import { useState, useEffect } from "react";
import { Star, BookmarkMinus, BrainCircuit } from "lucide-react";
import { getSavedCandidates } from "../data/mockDb";

const EmployerSaved = () => {
  const [savedUsers, setSavedUsers] = useState([]);

  useEffect(() => {
    // 1-qadamda bazaga 3 ta nomzod qo'shgandik, o'shalar chiqadi
    setSavedUsers(getSavedCandidates());
  }, []);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Saqlangan Nomzodlar
        </h1>
        <p className="text-slate-500">
          Keyinchalik ko'rib chiqish uchun belgilab qo'ygan mutaxassislaringiz (
          {savedUsers.length} ta).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {savedUsers.map((user) => (
          <div
            key={user.id}
            className="bg-white rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-all duration-300 flex flex-col"
          >
            <div className="p-6 border-b border-slate-100 flex-1">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {user.name}
                  </h3>
                  <p className="text-indigo-600 text-sm font-medium">
                    @{user.username}
                  </p>
                </div>
                <div className="flex items-center gap-1 bg-yellow-100 text-yellow-700 px-2.5 py-1 rounded-lg font-bold text-sm">
                  <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />{" "}
                  {user.portfolio.overall}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {Object.keys(user.portfolio.skills)
                  .slice(0, 3)
                  .map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 bg-slate-50 border border-slate-200 text-slate-600 rounded-md text-xs font-bold"
                    >
                      {skill}
                    </span>
                  ))}
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-b-2xl">
              <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-white border border-red-200 text-red-500 font-bold rounded-xl hover:bg-red-50 hover:text-red-600 transition-colors">
                <BookmarkMinus className="w-5 h-5" /> Ro'yxatdan olish
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmployerSaved;
