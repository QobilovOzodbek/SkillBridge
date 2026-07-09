// src/layouts/StudentLayout.jsx
import { useState } from "react";
import {
  Navigate,
  Outlet,
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";
import {
  BookOpen,
  UserCircle,
  LogOut,
  BrainCircuit,
  CheckSquare,
  GraduationCap,
  MessageSquare,
  Briefcase,
  Award,
} from "lucide-react";

const StudentLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isHovered, setIsHovered] = useState(false); // Sichqoncha holati

  const userStr = localStorage.getItem("currentUser");
  if (!userStr) return <Navigate to="/login" replace />;
  const user = JSON.parse(userStr);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  const navLinks = [
    { path: "/student", name: "Bosh sahifa", icon: BrainCircuit },
    { path: "/student/courses", name: "Kurslarim", icon: BookOpen },
    { path: "/student/tasks", name: "Vazifalar", icon: CheckSquare },
    { path: "/student/certificates", name: "Sertifikatlar", icon: Award }, // YANGI QO'SHILDI
    { path: "/student/messages", name: "Xabarlar", icon: MessageSquare },
    { path: "/student/portfolio", name: "Portfolio", icon: Briefcase },
    { path: "/student/vacancies", name: "Ish o'rinlari", icon: Briefcase },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* SICHQONCHA BILAN BOSHQARILADIGAN SIDEBAR */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`fixed top-0 left-0 h-screen bg-white border-r border-slate-200 flex flex-col z-50 overflow-hidden shadow-sm transition-all duration-300 ease-in-out ${isHovered ? "w-64 shadow-2xl" : "w-20"}`}
      >
        {/* Logo */}
        <div className="h-20 flex items-center px-6 border-b border-slate-100 min-w-[256px]">
          <GraduationCap className="w-8 h-8 min-w-[32px] text-indigo-600 mr-4" />
          <span
            className={`text-xl font-black text-slate-900 transition-opacity duration-200 ${isHovered ? "opacity-100" : "opacity-0"}`}
          >
            SkillBridge
          </span>
        </div>

        {/* Menyu */}
        <nav className="flex-1 py-6 space-y-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center px-6 py-3 min-w-[256px] transition-colors font-medium ${isActive ? "bg-indigo-50 text-indigo-700 border-r-4 border-indigo-600" : "text-slate-600 hover:bg-slate-50"}`}
              >
                <Icon className="w-6 h-6 min-w-[24px] mr-4" />
                <span
                  className={`transition-opacity duration-200 whitespace-nowrap ${isHovered ? "opacity-100" : "opacity-0"}`}
                >
                  {link.name}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Profil va Chiqish */}
        <div className="p-4 border-t border-slate-100 min-w-[256px]">
          <div
            className={`flex items-center px-2 mb-4 transition-opacity duration-200 ${isHovered ? "opacity-100" : "opacity-0"}`}
          >
            <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold mr-3">
              {user.name.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-slate-900 truncate">
                {user.name}
              </p>
              <p className="text-xs text-slate-500">Talaba</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center w-full px-2 py-2 text-slate-600 hover:bg-red-50 hover:text-red-600 rounded-xl font-bold transition-colors"
          >
            <LogOut className="w-6 h-6 min-w-[24px] mr-4" />
            <span
              className={`transition-opacity duration-200 whitespace-nowrap ${isHovered ? "opacity-100" : "opacity-0"}`}
            >
              Chiqish
            </span>
          </button>
        </div>
      </div>

      {/* DINAMIK CHEKINADIGAN ASOSIY QISM (PUSH EFFEKT) */}
      <div
        className={`flex-1 h-screen overflow-auto bg-slate-50 p-4 md:p-8 lg:p-10 transition-all duration-300 ease-in-out ${isHovered ? "ml-64" : "ml-20"}`}
      >
        <Outlet />
      </div>
    </div>
  );
};

export default StudentLayout;
