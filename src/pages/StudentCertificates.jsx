// src/pages/StudentCertificates.jsx
import { Award, Download, Eye, Calendar, CheckCircle } from "lucide-react";

const StudentCertificates = () => {
  // Vaqtinchalik sertifikatlar ro'yxati (mock data)
  const certificates = [
    {
      id: "CERT-2026-001",
      course: "React va Redux Asoslari",
      instructor: "Alisher Rustamov",
      date: "2026-06-15",
      grade: "A'lo (95%)",
      color: "from-indigo-500 to-purple-600",
    },
    {
      id: "CERT-2026-042",
      course: "Zamonaviy UI/UX Dizayn",
      instructor: "Malika Tohirova",
      date: "2026-05-20",
      grade: "Yaxshi (88%)",
      color: "from-blue-500 to-cyan-500",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900 mb-2">
            Sertifikatlarim
          </h1>
          <p className="text-slate-500 text-lg">
            Muvaffaqiyatli yakunlangan kurslar va yutuqlar.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {certificates.map((cert) => (
          <div
            key={cert.id}
            className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden group hover:shadow-xl hover:shadow-indigo-100 transition-all"
          >
            {/* Sertifikatning yuqori (vizual) qismi */}
            <div
              className={`h-32 bg-gradient-to-r ${cert.color} relative overflow-hidden flex items-center justify-center`}
            >
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm opacity-50"></div>
              <div className="relative z-10 flex flex-col items-center text-white">
                <Award className="w-12 h-12 mb-2" />
                <span className="font-bold tracking-widest uppercase text-sm opacity-90">
                  Muvaffaqiyat Sertifikati
                </span>
              </div>
            </div>

            {/* Sertifikat ma'lumotlari */}
            <div className="p-6">
              <h3 className="text-2xl font-black text-slate-900 mb-1">
                {cert.course}
              </h3>
              <p className="text-slate-500 mb-6 font-medium">
                Ustoz: {cert.instructor}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-50 p-3 rounded-xl flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-indigo-500" />
                  <div>
                    <p className="text-xs text-slate-400 font-bold uppercase">
                      Berilgan sana
                    </p>
                    <p className="text-sm font-bold text-slate-700">
                      {cert.date}
                    </p>
                  </div>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                  <div>
                    <p className="text-xs text-slate-400 font-bold uppercase">
                      Natija
                    </p>
                    <p className="text-sm font-bold text-slate-700">
                      {cert.grade}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className="text-xs font-mono font-bold text-slate-400">
                  ID: {cert.id}
                </span>
                <div className="flex gap-2">
                  <button
                    className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors tooltip-trigger"
                    title="Ko'rish"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors text-sm font-bold">
                    <Download className="w-4 h-4" /> PDF
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentCertificates;
