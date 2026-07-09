// src/pages/TeacherDashboard.jsx
import {
  Wallet,
  Users,
  BookOpen,
  TrendingUp,
  CheckCircle,
  Clock,
  Bell,
} from "lucide-react";

const TeacherDashboard = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900 mb-2">
            Boshqaruv Paneli
          </h1>
          <p className="text-slate-500 text-lg">
            Bugungi holat va o'quvchilar statistikasi.
          </p>
        </div>
        <button className="relative p-3 bg-white rounded-full shadow-sm border border-slate-200 hover:bg-slate-50">
          <Bell className="w-6 h-6 text-slate-600" />
          <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </div>

      {/* METRIKALAR (Top statistika) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          {
            title: "Umumiy Daromad",
            value: "$2,450",
            icon: Wallet,
            color: "text-emerald-600",
            bg: "bg-emerald-100",
          },
          {
            title: "Faol O'quvchilar",
            value: "148 ta",
            icon: Users,
            color: "text-blue-600",
            bg: "bg-blue-100",
          },
          {
            title: "Mening Kurslarim",
            value: "4 ta",
            icon: BookOpen,
            color: "text-purple-600",
            bg: "bg-purple-100",
          },
          {
            title: "O'rtacha Baho",
            value: "4.9",
            icon: TrendingUp,
            color: "text-yellow-600",
            bg: "bg-yellow-100",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4"
          >
            <div className={`p-4 rounded-2xl ${item.bg}`}>
              <item.icon className={`w-8 h-8 ${item.color}`} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-400">{item.title}</p>
              <h3 className="text-2xl font-black text-slate-900">
                {item.value}
              </h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* CHAP TOMON: Tekshirilishi kerak bo'lgan vazifalar (Yangi funksiya) */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Clock className="w-6 h-6 text-amber-500" /> Tekshiruv kutayotgan
            vazifalar
          </h2>
          <div className="space-y-4">
            {[
              {
                student: "Ali Valiyev",
                course: "React Asoslari",
                time: "2 soat oldin",
              },
              {
                student: "Malika Tohirova",
                course: "UI/UX Dizayn",
                time: "5 soat oldin",
              },
              {
                student: "Jasur Qodirov",
                course: "Python Backend",
                time: "1 kun oldin",
              },
            ].map((task, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100"
              >
                <div>
                  <h4 className="font-bold text-slate-800">{task.student}</h4>
                  <p className="text-xs text-slate-500">
                    {task.course} • {task.time}
                  </p>
                </div>
                <button className="px-4 py-2 bg-emerald-100 text-emerald-700 font-bold rounded-xl hover:bg-emerald-200 transition-colors text-sm">
                  Tekshirish
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* O'NG TOMON: So'nggi xaridlar / Daromad */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <CheckCircle className="w-6 h-6 text-emerald-500" /> So'nggi
            To'lovlar
          </h2>
          <div className="space-y-4">
            {[
              {
                name: "Sardor Bek",
                amount: "+$45.00",
                course: "React Asoslari",
              },
              {
                name: "Laylo Qizi",
                amount: "+$45.00",
                course: "React Asoslari",
              },
              { name: "Umidjon", amount: "+$60.00", course: "Python Backend" },
            ].map((payment, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-4 border-b border-slate-50 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-600">
                    {payment.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{payment.name}</h4>
                    <p className="text-xs text-slate-500">{payment.course}</p>
                  </div>
                </div>
                <span className="font-black text-emerald-600">
                  {payment.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
