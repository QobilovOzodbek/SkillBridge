// src/pages/StudentTasks.jsx
import { CheckCircle2, Clock, FileText, AlertCircle } from "lucide-react";

const StudentTasks = () => {
  const tasks = [
    {
      id: 1,
      title: "To-do List yaratish",
      status: "done",
      points: 10,
      deadline: "2026-07-10",
    },
    {
      id: 2,
      title: "API integratsiyasi",
      status: "pending",
      points: 25,
      deadline: "2026-07-15",
    },
    {
      id: 3,
      title: "Portfolio saytini ishga tushirish",
      status: "review",
      points: 50,
      deadline: "2026-07-20",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-black text-slate-900 mb-8">
        Vazifalar paneli
      </h1>
      <div className="space-y-4">
        {tasks.map((t) => (
          <div
            key={t.id}
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between hover:border-indigo-200 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div
                className={`p-3 rounded-full ${t.status === "done" ? "bg-green-100 text-green-600" : t.status === "review" ? "bg-amber-100 text-amber-600" : "bg-slate-100 text-slate-600"}`}
              >
                {t.status === "done" ? <CheckCircle2 /> : <Clock />}
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900">{t.title}</h3>
                <p className="text-sm text-slate-400">Deadline: {t.deadline}</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <span className="font-black text-indigo-600">
                +{t.points} ball
              </span>
              <button className="px-5 py-2 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800">
                {t.status === "done" ? "Ko'rish" : "Topshirish"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default StudentTasks;
