// src/pages/EmployerDashboard.jsx
import { useState, useEffect } from "react";
import {
  Search,
  BrainCircuit,
  Star,
  Globe,
  Send,
  Filter,
  UserCheck,
  Bookmark,
  Download,
  MessageSquare,
  X,
  Eye,
} from "lucide-react";
import { getUsers, searchCandidates } from "../data/mockDb";

const EmployerDashboard = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [minScore, setMinScore] = useState(0);
  const [candidates, setCandidates] = useState([]);
  const [isFiltered, setIsFiltered] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  useEffect(() => {
    loadAllStudents();
  }, []);

  const loadAllStudents = () => {
    const users = getUsers();
    let students = users.filter(
      (u) =>
        u.role === "student" &&
        u.portfolio &&
        Object.keys(u.portfolio.skills).length > 0,
    );
    students = students.sort(
      (a, b) => b.portfolio.overall - a.portfolio.overall,
    );
    setCandidates(students);
    setIsFiltered(false);
  };

  const handleFilter = (e) => {
    e.preventDefault();
    let results = [];

    if (!searchQuery.trim()) {
      results = getUsers().filter(
        (u) =>
          u.role === "student" &&
          u.portfolio &&
          Object.keys(u.portfolio.skills).length > 0,
      );
      setIsFiltered(false);
    } else {
      results = searchCandidates(searchQuery);
      setIsFiltered(true);
    }

    if (minScore > 0) {
      results = results.filter((c) => c.portfolio.overall >= minScore);
    }

    if (!searchQuery.trim()) {
      results = results.sort(
        (a, b) => b.portfolio.overall - a.portfolio.overall,
      );
    }

    setCandidates(results);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setMinScore(0);
    loadAllStudents();
  };

  return (
    <div className="max-w-6xl mx-auto pb-10">
      {/* Sarlavha */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Mutaxassislar Bazasi
        </h1>
        <p className="text-slate-500">
          Barcha faol nomzodlarni ko'ring yoki AI orqali qidiring.
        </p>
      </div>

      {/* QIDIRUV VA FILTRLAR */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8">
        <form
          onSubmit={handleFilter}
          className="flex flex-col md:flex-row gap-4"
        >
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <BrainCircuit className="h-6 w-6 text-indigo-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Texnologiyalarni kiriting (React, Django...)"
              className="block w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none transition-all text-lg"
            />
          </div>

          <div className="relative w-full md:w-64">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Filter className="h-5 w-5 text-slate-400" />
            </div>
            <select
              value={minScore}
              onChange={(e) => setMinScore(Number(e.target.value))}
              className="block w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none appearance-none font-medium text-slate-700 text-lg"
            >
              <option value={0}>Barcha reytinglar</option>
              <option value={80}>80+ ball (Yaxshi)</option>
              <option value={90}>90+ ball (Ekspert)</option>
            </select>
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              className="px-8 bg-indigo-900 text-white font-bold rounded-xl hover:bg-indigo-800 transition-colors flex items-center gap-2"
            >
              <Search className="w-5 h-5" /> Topish
            </button>
            {(searchQuery || minScore > 0) && (
              <button
                type="button"
                onClick={clearFilters}
                className="px-6 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-colors"
              >
                Tozalash
              </button>
            )}
          </div>
        </form>
      </div>

      {/* NATIJALAR / NOMZODLAR CARDLARI */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          {isFiltered ? "Topilgan nomzodlar" : "Barcha mutaxassislar"}
          <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">
            {candidates.length} ta
          </span>
        </h2>

        {candidates.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 flex flex-col items-center">
            <UserCheck className="w-16 h-16 text-slate-300 mb-4" />
            <p className="text-slate-500 text-lg">
              Ushbu shartlarga mos nomzod topilmadi.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {candidates.map((candidate) => (
              <div
                key={candidate.id}
                className="bg-white rounded-2xl shadow-sm border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer overflow-hidden"
                onClick={() => setSelectedCandidate(candidate)}
              >
                {/* Card Tepasi (Ism va Reyting) */}
                <div className="p-6 border-b border-slate-100 flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">
                        {candidate.name}
                      </h3>
                      <p className="text-indigo-600 text-sm font-medium">
                        @{candidate.username}
                      </p>
                    </div>
                    {isFiltered && candidate.matchScore ? (
                      <div className="flex items-center gap-1 bg-green-100 text-green-700 px-2.5 py-1 rounded-lg font-bold text-sm">
                        <BrainCircuit className="w-4 h-4" />{" "}
                        {candidate.matchScore}%
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 bg-yellow-100 text-yellow-700 px-2.5 py-1 rounded-lg font-bold text-sm">
                        <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />{" "}
                        {candidate.portfolio.overall}
                      </div>
                    )}
                  </div>

                  {/* Ko'nikmalar qisqacha */}
                  <div className="flex flex-wrap gap-2">
                    {Object.keys(candidate.portfolio.skills)
                      .slice(0, 3)
                      .map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 bg-slate-50 border border-slate-200 text-slate-600 rounded-md text-xs font-bold"
                        >
                          {skill}
                        </span>
                      ))}
                    {Object.keys(candidate.portfolio.skills).length > 3 && (
                      <span className="px-2.5 py-1 bg-slate-100 text-slate-500 rounded-md text-xs font-bold">
                        +{Object.keys(candidate.portfolio.skills).length - 3} ta
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Pastki Qismi */}
                <div className="bg-slate-50 p-4 flex justify-between items-center group">
                  <span className="text-sm font-bold text-slate-500 group-hover:text-indigo-600 transition-colors">
                    Profilni ko'rish
                  </span>
                  <Eye className="w-5 h-5 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL OYNA (Profilni To'liq Ko'rish) */}
      {selectedCandidate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
          onClick={() => setSelectedCandidate(null)}
        >
          <div
            className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h2 className="text-2xl font-black text-slate-900">
                Nomzod Profili
              </h2>
              <button
                onClick={() => setSelectedCandidate(null)}
                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8 overflow-y-auto custom-scrollbar">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h1 className="text-3xl font-bold text-slate-900">
                    {selectedCandidate.name}
                  </h1>
                  <p className="text-lg text-slate-500">
                    ID: #{selectedCandidate.id} | @{selectedCandidate.username}
                  </p>
                </div>
                <div className="text-center bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
                  <p className="text-sm font-bold text-yellow-700 mb-1">
                    Umumiy Reyting
                  </p>
                  <p className="text-3xl font-black text-yellow-600 flex items-center justify-center gap-1">
                    {selectedCandidate.portfolio.overall}{" "}
                    <Star className="w-6 h-6 fill-yellow-500" />
                  </p>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <BrainCircuit className="w-5 h-5 text-indigo-600" />{" "}
                  Tasdiqlangan Ko'nikmalar
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(selectedCandidate.portfolio.skills).map(
                    ([skill, score]) => (
                      <div
                        key={skill}
                        className="flex justify-between items-center p-3 bg-slate-50 border border-slate-200 rounded-xl"
                      >
                        <span className="font-bold text-slate-700">
                          {skill}
                        </span>
                        <span className="font-black text-indigo-600">
                          {score} ball
                        </span>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-slate-100 bg-white grid grid-cols-2 md:grid-cols-4 gap-3">
              <button className="flex items-center justify-center gap-2 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors col-span-2 md:col-span-1">
                <Send className="w-4 h-4" /> Taklif
              </button>
              <button className="flex items-center justify-center gap-2 py-3 bg-green-50 text-green-700 font-bold rounded-xl hover:bg-green-100 transition-colors border border-green-200">
                <MessageSquare className="w-4 h-4" /> Xabar
              </button>
              <button className="flex items-center justify-center gap-2 py-3 bg-slate-50 text-slate-700 font-bold rounded-xl hover:bg-slate-100 transition-colors border border-slate-200">
                <Bookmark className="w-4 h-4" /> Saqlash
              </button>
              <button className="flex items-center justify-center gap-2 py-3 bg-slate-50 text-slate-700 font-bold rounded-xl hover:bg-slate-100 transition-colors border border-slate-200">
                <Download className="w-4 h-4" /> CV yuklash
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployerDashboard;
