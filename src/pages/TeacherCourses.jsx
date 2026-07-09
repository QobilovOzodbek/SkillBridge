import { Plus, BookOpen, Edit, Trash2 } from "lucide-react";

const TeacherCourses = () => {
  const courses = [
    {
      id: 1,
      title: "React va Redux Asoslari",
      students: 120,
      price: "$45",
      status: "Faol",
    },
    {
      id: 2,
      title: "Python Django Backend",
      students: 85,
      price: "$60",
      status: "Faol",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900">
            Mening Kurslarim
          </h1>
          <p className="text-slate-500">Barcha yaratgan o'quv dasturlaringiz</p>
        </div>
        <button className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-3 rounded-xl font-bold hover:bg-emerald-700 shadow-lg shadow-emerald-200">
          <Plus size={20} /> Yangi Kurs Qo'shish
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
                <BookOpen size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  {course.title}
                </h3>
                <span className="text-xs font-bold px-2 py-1 bg-green-100 text-green-700 rounded-full">
                  {course.status}
                </span>
              </div>
            </div>
            <div className="flex justify-between items-center pt-4 border-t border-slate-100 mt-auto">
              <p className="text-slate-500 font-medium">
                O'quvchilar:{" "}
                <span className="font-bold text-slate-900">
                  {course.students}
                </span>
              </p>
              <p className="text-slate-500 font-medium">
                Narxi:{" "}
                <span className="font-bold text-emerald-600">
                  {course.price}
                </span>
              </p>
            </div>
            <div className="flex gap-2 mt-4">
              <button className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-700 py-2 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors">
                <Edit size={16} /> Tahrirlash
              </button>
              <button className="px-4 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl flex items-center justify-center transition-colors">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default TeacherCourses;
