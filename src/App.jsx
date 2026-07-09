// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Umumiy sahifalar
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Layoutlar (Qoliplar)
import StudentLayout from "./layouts/StudentLayout";
import EmployerLayout from "./layouts/EmployerLayout";
import TeacherLayout from "./layouts/TeacherLayout";

// Talaba sahifalari
import StudentDashboard from "./pages/StudentDashboard";
import StudentCourses from "./pages/StudentCourses";
import StudentTasks from "./pages/StudentTasks";
import StudentMessages from "./pages/StudentMessages";
import StudentPortfolio from "./pages/StudentPortfolio";
import StudentCertificates from "./pages/StudentCertificates";
import StudentVacancies from "./pages/StudentVacancies";

// Ish beruvchi sahifalari
import EmployerDashboard from "./pages/EmployerDashboard";
import EmployerSaved from "./pages/EmployerSaved";
import EmployerMessages from "./pages/EmployerMessages";
import EmployerVacancies from "./pages/EmployerVacancies";

// Ustoz sahifalari
import TeacherDashboard from "./pages/TeacherDashboard";
import TeacherCourses from "./pages/TeacherCourses";
import TeacherStudents from "./pages/TeacherStudents";
import TeacherFinance from "./pages/TeacherFinance";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Asosiy va Avtorizatsiya sahifalari */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* TALABALAR QISMI (Oq rangli panel) */}
        <Route path="/student" element={<StudentLayout />}>
          <Route index element={<StudentDashboard />} />
          <Route path="courses" element={<StudentCourses />} />
          <Route path="tasks" element={<StudentTasks />} />
          <Route path="certificates" element={<StudentCertificates />} />
          <Route path="vacancies" element={<StudentVacancies />} />
          <Route path="messages" element={<StudentMessages />} />
          <Route path="portfolio" element={<StudentPortfolio />} />
        </Route>

        {/* ISH BERUVCHILAR QISMI (Qora rangli panel) */}
        <Route path="/employer" element={<EmployerLayout />}>
          <Route index element={<EmployerDashboard />} />
          <Route path="vacancies" element={<EmployerVacancies />} />
          <Route path="saved" element={<EmployerSaved />} />
          <Route path="messages" element={<EmployerMessages />} />
        </Route>

        {/* USTOZLAR QISMI (Yashil rangli panel) */}
        <Route path="/teacher" element={<TeacherLayout />}>
          <Route index element={<TeacherDashboard />} />
          <Route path="courses" element={<TeacherCourses />} />
          <Route path="students" element={<TeacherStudents />} />
          <Route path="finance" element={<TeacherFinance />} />
        </Route>

        {/* Noto'g'ri manzilga kirganda loginga qaytarish */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
