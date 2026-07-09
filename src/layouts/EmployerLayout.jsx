// src/layouts/EmployerLayout.jsx
import { useState, useEffect } from "react";
import {
  Navigate,
  Outlet,
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  MessageSquare,
  LogOut,
  Briefcase,
} from "lucide-react";
import { initDB } from "../data/mockDb";

const EmployerLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    initDB();
  }, []);

  const userStr = localStorage.getItem("currentUser");
  if (!userStr) return <Navigate to="/login" replace />;
  const user = JSON.parse(userStr);

  if (user.role !== "employer") return <Navigate to="/login" replace />;

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  const navLinks = [
    { path: "/employer", name: "Kadrlar Qidiruvi", icon: LayoutDashboard },
    { path: "/employer/saved", name: "Saqlanganlar", icon: Users },
    { path: "/employer/messages", name: "Suhbatlar", icon: MessageSquare },
    { path: "/employer/vacancies", name: "E'lonlarim", icon: LayoutDashboard },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* SIDEBAR */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`fixed top-0 left-0 h-screen bg-slate-950 border-r border-slate-800 flex flex-col z-50 overflow-hidden shadow-2xl transition-all duration-300 ease-in-out ${isHovered ? "w-64" : "w-20"}`}
      >
        <div className="h-20 flex items-center px-6 border-b border-slate-800 min-w-[256px]">
          <Briefcase className="w-8 h-8 min-w-[32px] text-yellow-500 mr-4" />
          <span
            className={`text-xl font-black text-white transition-opacity duration-200 ${isHovered ? "opacity-100" : "opacity-0"}`}
          >
            HR Panel
          </span>
        </div>

        <nav className="flex-1 py-6 space-y-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive =
              link.path === "/employer"
                ? location.pathname === "/employer"
                : location.pathname.startsWith(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center px-6 py-3 min-w-[256px] transition-colors font-medium ${isActive ? "bg-slate-800 text-yellow-500 border-r-4 border-yellow-500" : "text-slate-400 hover:bg-slate-900 hover:text-white"}`}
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

        <div className="p-4 border-t border-slate-800 min-w-[256px]">
          <div
            className={`mb-4 px-2 transition-opacity duration-200 ${isHovered ? "opacity-100" : "opacity-0"}`}
          >
            <p className="text-sm font-bold text-white truncate">{user.name}</p>
            <p className="text-xs text-yellow-500">Ish beruvchi</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center w-full px-2 py-2 text-slate-400 hover:bg-red-500/10 hover:text-red-400 rounded-xl transition-colors font-medium"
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

      {/* MAIN CONTENT */}
      <div
        className={`flex-1 h-screen overflow-auto bg-slate-50 p-4 md:p-8 lg:p-10 transition-all duration-300 ease-in-out ${isHovered ? "ml-64" : "ml-20"}`}
      >
        <Outlet />
      </div>
    </div>
  );
};

export default EmployerLayout;
