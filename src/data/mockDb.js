// src/data/mockDb.js

export const initDB = () => {
  const existingData = localStorage.getItem("users");
  let shouldUpdate = true;

  if (existingData) {
    try {
      const parsed = JSON.parse(existingData);
      // Agar "ali_dev" paroli bilan VA "teacher" bazada mavjud bo'lsa, yangilash shart emas
      const hasAli = parsed.find(
        (u) => u.username === "ali_dev" && u.password === "123",
      );
      const hasTeacher = parsed.find((u) => u.username === "teacher");

      if (hasAli && hasTeacher) {
        shouldUpdate = false;
      }
    } catch (e) {}
  }

  // Agar baza eskirgan, xato yoki Ustoz yo'q bo'lsa, 100% yangi to'g'ri ma'lumotlar yuklanadi
  if (shouldUpdate) {
    const initialUsers = [
      {
        id: 1,
        username: "student",
        password: "123",
        role: "student",
        name: "Talaba Test",
        portfolio: { skills: {}, overall: 0 },
      },
      {
        id: 2,
        username: "employer",
        password: "123",
        role: "employer",
        name: "TechCorp LLC",
      },
      // YANGI QO'SHILGAN USTOZ PROFILI:
      {
        id: 3,
        username: "teacher",
        password: "123",
        role: "teacher",
        name: "Alisher Rustamov",
        portfolio: null,
      },
      // DIQQAT: Hammaga password: '123' qo'shildi!
      {
        id: 101,
        username: "ali_dev",
        password: "123",
        role: "student",
        name: "Ali Valiyev",
        portfolio: {
          skills: { Python: 95, Django: 88, PostgreSQL: 90 },
          overall: 91,
          github: "github.com/alidev",
        },
      },
      {
        id: 102,
        username: "malika_frontend",
        password: "123",
        role: "student",
        name: "Malika Tohirova",
        portfolio: {
          skills: { React: 95, JavaScript: 90, "Tailwind CSS": 92 },
          overall: 92,
          github: "github.com/malika-front",
        },
      },
      {
        id: 103,
        username: "jasur_fullstack",
        password: "123",
        role: "student",
        name: "Jasur Qodirov",
        portfolio: {
          skills: { React: 85, Django: 80, Python: 82, PostgreSQL: 85 },
          overall: 83,
          github: "github.com/jasur-full",
        },
      },
    ];
    localStorage.setItem("users", JSON.stringify(initialUsers));

    localStorage.setItem("employer_saved", JSON.stringify([101, 102, 103]));
    localStorage.setItem(
      "employer_chats",
      JSON.stringify([
        {
          contactId: 101,
          contactName: "Ali Valiyev",
          lastTime: "10:30",
          messages: [
            {
              id: 1,
              sender: "employer",
              text: "Salom Ali! Rezyumengizni ko'rib chiqdik, juda zo'r.",
              time: "10:00",
            },
            {
              id: 2,
              sender: "student",
              text: "Assalomu alaykum! Katta rahmat.",
              time: "10:15",
            },
            {
              id: 3,
              sender: "employer",
              text: "Ertaga onlayn suhbatga vaqtingiz bormi?",
              time: "10:20",
            },
            {
              id: 4,
              sender: "student",
              text: "Ha, albatta. Soat nechada?",
              time: "10:30",
            },
          ],
        },
        {
          contactId: 102,
          contactName: "Malika Tohirova",
          lastTime: "Kecha",
          messages: [
            {
              id: 1,
              sender: "employer",
              text: "Malika, portfolioingiz menga yoqdi.",
              time: "15:00",
            },
            {
              id: 2,
              sender: "student",
              text: "Rahmat! Qanday loyihalar ustida ishlayapsizlar?",
              time: "Kecha",
            },
          ],
        },
      ]),
    );
  }
};

export const getUsers = () => JSON.parse(localStorage.getItem("users")) || [];

export const registerUser = (userData) => {
  const users = getUsers();
  if (users.find((u) => u.username === userData.username))
    return { success: false, error: "Band!" };
  const newUser = {
    ...userData,
    id: Date.now(),
    portfolio: { skills: {}, overall: 0 },
  };
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));
  return { success: true, user: newUser };
};

export const loginUser = (username, password) => {
  const users = getUsers();
  const user = users.find(
    (u) => u.username === username && u.password === password,
  );
  if (user) return { success: true, user };
  return { success: false, error: "Login yoki parol noto'g'ri!" };
};

export const getSavedCandidates = () => {
  const savedIds = JSON.parse(localStorage.getItem("employer_saved")) || [];
  return getUsers().filter((u) => savedIds.includes(u.id));
};

export const getChats = () =>
  JSON.parse(localStorage.getItem("employer_chats")) || [];

export const searchCandidates = (requiredSkillsStr) => {
  const students = getUsers().filter(
    (u) =>
      u.role === "student" &&
      u.portfolio &&
      Object.keys(u.portfolio.skills).length > 0,
  );
  if (!requiredSkillsStr.trim()) return [];
  const required = requiredSkillsStr
    .toLowerCase()
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s);
  let results = [];
  students.forEach((student) => {
    let matchedCount = 0;
    let totalScore = 0;
    required.forEach((reqSkill) => {
      const foundSkill = Object.keys(student.portfolio.skills).find(
        (s) => s.toLowerCase() === reqSkill,
      );
      if (foundSkill) {
        matchedCount++;
        totalScore += student.portfolio.skills[foundSkill];
      }
    });
    if (matchedCount > 0) {
      results.push({
        ...student,
        matchScore: Math.round(
          (matchedCount / required.length) * 60 +
            (totalScore / matchedCount / 100) * 40,
        ),
      });
    }
  });
  return results.sort((a, b) => b.matchScore - a.matchScore);
};
