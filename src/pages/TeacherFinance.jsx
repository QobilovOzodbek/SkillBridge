import { DollarSign, Download, ArrowUpRight } from "lucide-react";

const TeacherFinance = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-black text-slate-900 mb-8">
        Moliya va Daromad
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-emerald-600 p-8 rounded-3xl text-white shadow-xl shadow-emerald-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-10 -mt-10"></div>
          <p className="text-emerald-100 font-bold mb-2">Joriy Balans</p>
          <h2 className="text-4xl font-black mb-6">$1,250.00</h2>
          <button className="bg-white text-emerald-700 w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-50 transition-colors">
            <DollarSign size={20} /> Pulni yechish
          </button>
        </div>

        <div className="md:col-span-2 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-center">
          <h3 className="text-xl font-bold text-slate-900 mb-4">
            So'nggi Tranzaksiyalar
          </h3>
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white rounded-xl shadow-sm">
                    <ArrowUpRight className="text-emerald-500" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">
                      Kurs xaridi (React)
                    </p>
                    <p className="text-xs text-slate-500">Bugun, 14:30</p>
                  </div>
                </div>
                <span className="font-black text-emerald-600">+$45.00</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default TeacherFinance;
