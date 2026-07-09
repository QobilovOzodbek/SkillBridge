// src/pages/EmployerMessages.jsx
import { useState, useEffect } from "react";
import { Send, User, MoreVertical, Paperclip } from "lucide-react";
import { getChats } from "../data/mockDb";

const EmployerMessages = () => {
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [newMessage, setNewMessage] = useState("");

  useEffect(() => {
    const loadedChats = getChats();
    setChats(loadedChats);
    if (loadedChats.length > 0) {
      setActiveChat(loadedChats[0]); // Birinchi chatni avtomatik ochib qo'yish
    }
  }, []);

  const handleSend = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    // Yangi xabarni aktiv chatga qo'shamiz (demo)
    const newMsgObj = {
      id: Date.now(),
      sender: "employer",
      text: newMessage,
      time: "Hozir",
    };
    setActiveChat({
      ...activeChat,
      messages: [...activeChat.messages, newMsgObj],
    });
    setNewMessage("");
  };

  return (
    <div className="h-[calc(100vh-6rem)] bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden flex">
      {/* CHAP TOMON: Suhbatlar ro'yxati */}
      <div className="w-1/3 border-r border-slate-100 flex flex-col bg-slate-50/50">
        <div className="p-4 border-b border-slate-100 bg-white">
          <h2 className="text-xl font-bold text-slate-800">Xabarlar</h2>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {chats.map((chat) => (
            <div
              key={chat.contactId}
              onClick={() => setActiveChat(chat)}
              className={`p-4 border-b border-slate-50 cursor-pointer flex items-center gap-3 transition-colors ${activeChat?.contactId === chat.contactId ? "bg-indigo-50 border-l-4 border-l-indigo-600" : "hover:bg-slate-50 border-l-4 border-l-transparent"}`}
            >
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold flex-shrink-0">
                {chat.contactName.charAt(0)}
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-bold text-slate-900 truncate">
                    {chat.contactName}
                  </h4>
                  <span className="text-xs text-slate-500 flex-shrink-0">
                    {chat.lastTime}
                  </span>
                </div>
                <p className="text-sm text-slate-500 truncate">
                  {chat.messages[chat.messages.length - 1]?.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* O'NG TOMON: Faol chat (WhatsApp uslubi) */}
      {activeChat ? (
        <div className="w-2/3 flex flex-col bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-slate-50">
          {/* Chat Tepasi */}
          <div className="p-4 bg-white border-b border-slate-100 flex justify-between items-center shadow-sm z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold">
                {activeChat.contactName.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold text-slate-900">
                  {activeChat.contactName}
                </h3>
                <p className="text-xs text-green-500 font-medium">Onlayn</p>
              </div>
            </div>
            <button className="text-slate-400 hover:text-slate-600">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Xabarlari */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
            {activeChat.messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "employer" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[70%] p-3 px-4 rounded-2xl ${msg.sender === "employer" ? "bg-indigo-600 text-white rounded-br-none shadow-md shadow-indigo-200" : "bg-white border border-slate-200 text-slate-800 rounded-bl-none shadow-sm"}`}
                >
                  <p>{msg.text}</p>
                  <p
                    className={`text-[10px] text-right mt-1 ${msg.sender === "employer" ? "text-indigo-200" : "text-slate-400"}`}
                  >
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Chat Yozish qismi */}
          <div className="p-4 bg-white border-t border-slate-100">
            <form onSubmit={handleSend} className="flex items-center gap-2">
              <button
                type="button"
                className="p-3 text-slate-400 hover:text-indigo-600 transition-colors bg-slate-50 rounded-full"
              >
                <Paperclip className="w-5 h-5" />
              </button>
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Xabar yozing..."
                className="flex-1 px-5 py-3.5 bg-slate-100 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              />
              <button
                type="submit"
                className="p-3.5 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="w-2/3 flex items-center justify-center flex-col text-slate-400">
          <User className="w-16 h-16 mb-4 text-slate-300" />
          <p>Suhbatni boshlash uchun chap tomondan nomzodni tanlang.</p>
        </div>
      )}
    </div>
  );
};

export default EmployerMessages;
