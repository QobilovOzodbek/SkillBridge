// src/pages/StudentCourses.jsx
import { Play } from "lucide-react";

const StudentCourses = () => {
  const courses = [
    {
      title: "React Pro",
      desc: "Murakkab komponentlar va Redux",
      progress: 75,
      color: "bg-blue-600",
    },
    {
      title: "Python Backend",
      desc: "Django va FastAPI asoslari",
      progress: 40,
      color: "bg-emerald-600",
    },
    {
      title: "UI/UX Design",
      desc: "Figma va zamonaviy UI prinsiplari",
      progress: 10,
      color: "bg-purple-600",
    },
  ];

  return (
    <div className="p-8">
      <h1 className="text-3xl font-black text-slate-900 mb-8">
        Mening Kurslarim
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((c, i) => (
          <div
            key={i}
            className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:shadow-xl transition-all"
          >
            <div
              className={`w-16 h-16 ${c.color} rounded-2xl mb-6 flex items-center justify-center text-white`}
            >
              <Play className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">{c.title}</h3>
            <p className="text-slate-500 mb-6">{c.desc}</p>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-bold text-slate-400">Progress</span>
              <span className="font-black text-slate-900">{c.progress}%</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-600 rounded-full"
                style={{ width: `${c.progress}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentCourses;
