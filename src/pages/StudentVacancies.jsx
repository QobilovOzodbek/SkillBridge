// src/pages/StudentVacancies.jsx
import { Search, Building2, MapPin, DollarSign, Send } from "lucide-react";
import { useState } from "react";

const StudentVacancies = () => {
  const [applied, setApplied] = useState({});

  const jobs = [
    {
      id: 1,
      title: "Middle React Dasturchi",
      company: "TechCorp LLC",
      location: "Toshkent, Chilonzor",
      salary: "$800 - $1,200",
      type: "Full-time",
      skills: ["React", "Redux", "Tailwind"],
    },
    {
      id: 2,
      title: "Junior Python Backend",
      company: "FinTech Hub",
      location: "Masofaviy (Remote)",
      salary: "$400 - $600",
      type: "Remote",
      skills: ["Python", "Django", "PostgreSQL"],
    },
    {
      id: 3,
      title: "Frontend Amaliyotchi",
      company: "SoftDev Agency",
      location: "Toshkent, Yunusobod",
      salary: "Suhbat asosida",
      type: "Part-time",
      skills: ["HTML/CSS", "JavaScript"],
    },
  ];

  const handleApply = (id) => {
    setApplied((prev) => ({ ...prev, [id]: true }));
    // Aslida bu yerda backendga xabar ketadi
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-black text-slate-900 mb-8">Vakansiyalar</h1>

      {/* Qidiruv */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm mb-8 flex gap-4">
        <div className="relative flex-1">
          <Search
            className="absolute left-4 top-3.5 text-slate-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Kasb yoki texnologiyani yozing..."
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 font-medium"
          />
        </div>
        <button className="px-8 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
          Izlash
        </button>
      </div>

      {/* Ishlar ro'yxati */}
      <div className="space-y-4">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-indigo-200 transition-colors"
          >
            <div className="flex-1">
              <h3 className="text-xl font-black text-slate-900 mb-2">
                {job.title}
              </h3>
              <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-600 mb-4">
                <span className="flex items-center gap-1.5">
                  <Building2 size={16} className="text-indigo-500" />{" "}
                  {job.company}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={16} className="text-slate-400" /> {job.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <DollarSign size={16} className="text-emerald-500" />{" "}
                  {job.salary}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-slate-50 text-slate-600 rounded-lg text-xs font-bold border border-slate-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <button
                onClick={() => handleApply(job.id)}
                disabled={applied[job.id]}
                className={`w-full md:w-auto px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${applied[job.id] ? "bg-emerald-50 text-emerald-600 border border-emerald-200 cursor-not-allowed" : "bg-slate-900 text-white hover:bg-slate-800 shadow-lg"}`}
              >
                {applied[job.id] ? (
                  "Ariza yuborildi"
                ) : (
                  <>
                    <Send size={18} /> Topshirish
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentVacancies;
