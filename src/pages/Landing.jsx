// src/pages/Landing.jsx
import { Link } from "react-router-dom";
import {
  BrainCircuit,
  ArrowRight,
  GraduationCap,
  Briefcase,
  Presentation,
  Star,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const Landing = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* NAVBAR */}
      <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <BrainCircuit className="w-8 h-8 text-indigo-600" />
              <span className="text-2xl font-black text-slate-900 tracking-tight">
                SkillBridge
              </span>
            </div>
            <div className="hidden md:flex gap-8 font-medium text-slate-600">
              <a
                href="#features"
                className="hover:text-indigo-600 transition-colors"
              >
                Imkoniyatlar
              </a>
              <a
                href="#roles"
                className="hover:text-indigo-600 transition-colors"
              >
                Kimlar uchun?
              </a>
              <a
                href="#stats"
                className="hover:text-indigo-600 transition-colors"
              >
                Natijalar
              </a>
            </div>
            <div className="flex gap-4">
              <Link
                to="/login"
                className="px-5 py-2.5 text-slate-600 font-bold hover:text-indigo-600 transition-colors"
              >
                Kirish
              </Link>
              <Link
                to="/register"
                className="px-5 py-2.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all active:scale-95"
              >
                Boshlash
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Orqa fon effektlari */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-indigo-100/50 to-transparent rounded-full blur-3xl -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 font-bold text-sm mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4" /> O'zbekistondagi ilk AI ta'lim va
            karyera platformasi
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 leading-tight tracking-tight">
            Iqtidorlarni{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
              Imkoniyatlar
            </span>{" "}
            <br className="hidden md:block" /> bilan bog'laymiz
          </h1>

          <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            Talabalar o'rganadi, ustozlar daromad topadi, ish beruvchilar esa
            Sun'iy Intellekt yordamida eng zo'r kadrlarni bir zumda topadi.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="px-8 py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2 text-lg"
            >
              Ro'yxatdan o'tish <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/login"
              className="px-8 py-4 bg-white text-slate-900 border border-slate-200 font-bold rounded-xl hover:border-slate-300 hover:bg-slate-50 transition-all flex items-center justify-center text-lg shadow-sm"
            >
              Tizimga kirish
            </Link>
          </div>
        </div>
      </div>

      {/* ROLES SECTION (3 xil panel uchun) */}
      <div id="roles" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
              Har bir foydalanuvchi uchun alohida yondashuv
            </h2>
            <p className="text-slate-500 text-lg">
              SkillBridge tizimi 3 xil turdagi foydalanuvchilar uchun maxsus
              moslashtirilgan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Talaba */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl hover:shadow-indigo-100 transition-all group">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <GraduationCap className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">
                Talabalar
              </h3>
              <p className="text-slate-600 mb-6 line-clamp-3">
                Kurslarda o'qing, amaliy vazifalarni bajaring va reyting yig'ib
                to'g'ridan-to'g'ri kompaniyalardan ish takliflarini oling.
              </p>
              <ul className="space-y-3 font-medium text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-indigo-500" /> Avtomatik
                  Portfolio
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-indigo-500" /> AI
                  reyting tizimi
                </li>
              </ul>
            </div>

            {/* Ish beruvchi */}
            <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 text-slate-300 hover:shadow-xl hover:shadow-slate-900/20 transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 rounded-full blur-3xl opacity-20 -mr-10 -mt-10"></div>
              <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Briefcase className="w-8 h-8 text-yellow-500" />
              </div>
              <h3 className="text-2xl font-black text-white mb-3">
                Ish beruvchilar
              </h3>
              <p className="text-slate-400 mb-6 line-clamp-3">
                Sun'iy intellekt orqali o'zingizga kerakli texnologiyalarni
                biladigan kadrlarni bir necha soniyada toping.
              </p>
              <ul className="space-y-3 font-medium text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-yellow-500" /> AI
                  qidiruv filtri
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-yellow-500" />{" "}
                  To'g'ridan-to'g'ri chat
                </li>
              </ul>
            </div>

            {/* Ustoz */}
            <div className="p-8 rounded-3xl bg-emerald-50/50 border border-emerald-100 hover:shadow-xl hover:shadow-emerald-100 transition-all group">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Presentation className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">
                Ustozlar
              </h3>
              <p className="text-slate-600 mb-6 line-clamp-3">
                O'z kurslaringizni soting, o'quvchilar progressini kuzating va
                daromadingizni oson boshqaring.
              </p>
              <ul className="space-y-3 font-medium text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Moliya
                  paneli
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />{" "}
                  Vazifalarni tekshirish
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="bg-slate-900 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <BrainCircuit className="w-6 h-6 text-indigo-400" />
            <span className="text-xl font-black text-white">SkillBridge</span>
          </div>
          <p className="text-slate-400 text-sm">
            © 2026 SkillBridge. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex gap-4">
            <Link
              to="/register"
              className="text-indigo-400 hover:text-indigo-300 font-bold text-sm"
            >
              Hoziroq qo'shiling
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
