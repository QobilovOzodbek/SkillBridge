// src/pages/EmployerVacancies.jsx
import { Plus, Users, Edit, Trash2, Building, DollarSign } from "lucide-react";

const EmployerVacancies = () => {
  const vacancies = [
    {
      id: 1,
      title: "Middle React Dasturchi",
      salary: "$800 - $1,200",
      type: "Full-time",
      applicants: 12,
      status: "Faol",
    },
    {
      id: 2,
      title: "Junior Python Backend",
      salary: "$400 - $600",
      type: "Remote",
      applicants: 34,
      status: "Faol",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Vakansiyalar</h1>
          <p className="text-slate-500 mt-2">
            Kompaniyangizdagi ochiq ish o'rinlari va arizalar.
          </p>
        </div>
        <button className="flex items-center gap-2 px-5 py-3 bg-slate-900 text-yellow-500 rounded-xl font-bold hover:bg-slate-800 shadow-lg shadow-slate-900/20 transition-all">
          <Plus size={20} /> Yangi e'lon qo'shish
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {vacancies.map((job) => (
          <div
            key={job.id}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col group hover:border-yellow-400 transition-colors"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-14 h-14 bg-slate-900 text-yellow-500 rounded-2xl flex items-center justify-center">
                <Building size={28} />
              </div>
              <span className="px-3 py-1 bg-green-50 text-green-600 text-xs font-bold rounded-full">
                {job.status}
              </span>
            </div>

            <h3 className="text-xl font-black text-slate-900 mb-2">
              {job.title}
            </h3>

            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center gap-1 text-slate-500 font-medium text-sm">
                <DollarSign size={16} className="text-slate-400" /> {job.salary}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-200"></span>
              <span className="text-slate-500 font-medium text-sm">
                {job.type}
              </span>
            </div>

            <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-700 font-bold bg-slate-50 px-3 py-1.5 rounded-lg">
                <Users size={18} className="text-yellow-600" /> {job.applicants}{" "}
                ta ariza
              </div>
              <div className="flex gap-2">
                <button className="p-2 text-slate-400 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors">
                  <Edit size={18} />
                </button>
                <button className="p-2 text-slate-400 hover:text-red-600 bg-slate-50 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmployerVacancies;
