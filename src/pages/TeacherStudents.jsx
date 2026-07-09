import { Search, UserCheck } from "lucide-react";

const TeacherStudents = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-black text-slate-900 mb-8">O'quvchilarim</h1>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex gap-4">
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-3 text-slate-400"
              size={20}
            />
            <input
              type="text"
              placeholder="O'quvchini izlash..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 font-bold">
            <tr>
              <th className="p-4 pl-6">F.I.O</th>
              <th className="p-4">Kurs</th>
              <th className="p-4">Progress</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {[
              {
                name: "Ali Valiyev",
                course: "React va Redux",
                progress: 85,
                status: "A'lochi",
              },
              {
                name: "Jasur Qodirov",
                course: "Python Django",
                progress: 40,
                status: "O'qimoqda",
              },
            ].map((s, i) => (
              <tr
                key={i}
                className="border-b border-slate-50 last:border-0 hover:bg-slate-50"
              >
                <td className="p-4 pl-6 font-bold text-slate-900">{s.name}</td>
                <td className="p-4 text-slate-600">{s.course}</td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500"
                        style={{ width: `${s.progress}%` }}
                      ></div>
                    </div>
                    <span className="text-xs font-bold text-slate-500">
                      {s.progress}%
                    </span>
                  </div>
                </td>
                <td className="p-4">
                  <span className="flex items-center gap-1 text-emerald-600 text-sm font-bold bg-emerald-50 px-2 py-1 rounded-lg w-max">
                    <UserCheck size={16} /> {s.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default TeacherStudents;
