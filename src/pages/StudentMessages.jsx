// src/pages/StudentMessages.jsx
import { useState } from "react";
import { Send, Search, CheckCheck } from "lucide-react";

const StudentMessages = () => {
  const [activeChat, setActiveChat] = useState({
    name: "TechCorp HR",
    messages: [
      {
        id: 1,
        sender: "employer",
        text: "Salom, rezyumengizni ko'rib chiqdik.",
        time: "10:00",
      },
      {
        id: 2,
        sender: "student",
        text: "Assalomu alaykum! Juda xursandman.",
        time: "10:05",
      },
    ],
  });

  return (
    <div className="h-[75vh] bg-white rounded-3xl shadow-lg border border-slate-100 flex overflow-hidden">
      {/* Chap ustun: Chatlar ro'yxati */}
      <div className="w-1/3 border-r border-slate-100 bg-slate-50 p-4">
        <h2 className="font-bold mb-4">Suhbatlar</h2>
        <div className="p-3 bg-indigo-100 rounded-xl flex items-center gap-3 cursor-pointer">
          <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
            TC
          </div>
          <div>
            <p className="font-bold text-sm">TechCorp HR</p>
            <p className="text-xs text-slate-500">Suhbatni davom ettiring...</p>
          </div>
        </div>
      </div>

      {/* O'ng ustun: Chat oynasi */}
      <div className="w-2/3 flex flex-col">
        <div className="p-4 border-b border-slate-100 font-bold">
          TechCorp HR
        </div>
        <div className="flex-1 p-6 space-y-4 overflow-y-auto">
          {activeChat.messages.map((m) => (
            <div
              key={m.id}
              className={`flex ${m.sender === "employer" ? "justify-start" : "justify-end"}`}
            >
              <div
                className={`px-4 py-2 rounded-2xl max-w-[80%] ${m.sender === "employer" ? "bg-slate-100" : "bg-indigo-600 text-white"}`}
              >
                {m.text}
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 border-t border-slate-100 flex gap-2">
          <input
            className="flex-1 bg-slate-50 rounded-xl p-3 outline-none"
            placeholder="Xabar yozing..."
          />
          <button className="bg-indigo-600 text-white p-3 rounded-xl">
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};
export default StudentMessages;
