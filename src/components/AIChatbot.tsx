/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, MessageSquare, Sprout, ShieldAlert, CheckCircle, RefreshCw } from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
}

export default function AIChatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init-msg",
      role: "model",
      text: "আসসালামু আলাইকুম চাষী ভাই! আমি ইয়াছিন ক্রপ কেয়ার এর কৃত্রিম বুদ্ধিমত্তা কৃষিবিদ এআই ডাক্তার। আপনার ধান, আলু, মরিচ, বেগুন সহ যেকোনো ফসলের রোগ প্রতিরোধ, কোন কীটনাশক ছিটাবেন, সার প্রয়োগের উপযুক্ত নিয়ম কতটুকু—সব রোগের সঠিক গাইডলাইন দিতে প্রস্তুত। নিচে আপনার ফসলের যেকোনো সমস্যা বা জিজ্ঞাসা টাইপ করুন।",
      timestamp: new Date().toLocaleTimeString("bn-BD", { hour: "2-digit", minute: "2-digit" })
    }
  ]);
  const [inputValue, setInputValue] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto Scroll to last chat message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const quickQuestions = [
    "🍀 আলুর লেট ব্লাইট রোগ প্রতিরোধ",
    "🐛 মরিচের গাছের পাতা কোঁকড়ানো",
    "🌾 ধানের ফলন বৃদ্ধি ও সারের মাত্রা",
    "🧪 সোবিয়ন লিকুইড স্প্রে করার নিয়ম"
  ];

  async function handleSendMessage(textToSend: string) {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: "msg-" + Date.now(),
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString("bn-BD", { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsLoading(true);

    try {
      // Create request payload including chat history
      const historyPayload = messages.map((m) => ({
        role: m.role,
        text: m.text
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: textToSend,
          chatHistory: historyPayload
        })
      });

      const data = await res.json();

      const modelMsg: ChatMessage = {
        id: "msg-reply-" + Date.now(),
        role: "model",
        text: data.text,
        timestamp: new Date().toLocaleTimeString("bn-BD", { hour: "2-digit", minute: "2-digit" })
      };

      setMessages((prev) => [...prev, modelMsg]);
    } catch (err) {
      console.error("Chat error:", err);
      const errorMsg: ChatMessage = {
        id: "msg-err-" + Date.now(),
        role: "model",
        text: "দুঃখিত চাষী ভাই, সার্ভারের সাথে সংযোগ বিচ্ছিন্ন হয়েছে। দয়া করে আবার চেষ্টা করুন অথবা স্ক্রিনের যোগাযোগের নম্বরে সরাসরি ফোন দিয়ে আমাদের বিশেষজ্ঞের থেকে সমাধান নিন।",
        timestamp: new Date().toLocaleTimeString("bn-BD", { hour: "2-digit", minute: "2-digit" })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  }

  // Format response helper: replaces markdown headers/lists into styled HTML blocks if simple
  const renderMessageContent = (text: string) => {
    return text.split("\n").map((line, idx) => {
      if (line.startsWith("**") && line.endsWith("**")) {
        return <h4 key={idx} className="font-bold text-amber-300 my-1 text-sm">{line.replace(/\*\*/g, "")}</h4>;
      }
      if (line.startsWith("- ")) {
        return <li key={idx} className="ml-4 list-disc text-xs text-emerald-50 mb-1">{line.substring(2)}</li>;
      }
      if (line.startsWith("১. ") || line.startsWith("২. ") || line.startsWith("৩. ") || line.startsWith("৪. ") || line.startsWith("৫. ")) {
        return <div key={idx} className="ml-1 text-xs text-emerald-100 font-semibold mb-1">{line}</div>;
      }
      return <p key={idx} className="text-xs sm:text-sm text-emerald-50 mb-1 leading-relaxed">{line}</p>;
    });
  };

  return (
    <div className="bg-gradient-to-b from-emerald-900 to-emerald-950 border border-emerald-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[500px]">
      
      {/* Bot Chat Header */}
      <div className="p-4 bg-emerald-800/60 border-b border-emerald-800 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="p-2 bg-emerald-100 text-emerald-800 rounded-2xl">
              <Sprout className="w-5 h-5 animate-pulse" />
            </div>
            {/* Live active connection ping light */}
            <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-emerald-900" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center space-x-1">
              <span>এআই শস্য ডাক্তার চ্যাটবট</span>
              <span className="bg-emerald-700/80 text-[9px] text-amber-300 font-semibold px-2 py-0.5 rounded-full border border-emerald-600/40">কৃষিবিদ</span>
            </h3>
            <p className="text-[10px] text-emerald-300">যেকোনো কৃষি সমস্যার তাৎক্ষণিক সমাধান</p>
          </div>
        </div>

        <button 
          onClick={() => {
            setMessages([messages[0]]);
          }}
          className="text-xs text-emerald-300 hover:text-white hover:bg-emerald-800 px-2.5 py-1 rounded-xl transition-all"
          title="নতুন চ্যাট শুরু করুন"
        >
          ক্লিয়ার করুন
        </button>
      </div>

      {/* Message List area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-emerald-800">
        {messages.map((m) => {
          const isBot = m.role === "model";
          return (
            <div key={m.id} className={`flex ${isBot ? "justify-start" : "justify-end"}`}>
              <div className={`max-w-[85%] rounded-2xl p-3.5 ${
                isBot 
                  ? "bg-emerald-900/50 border border-emerald-800/60 text-white rounded-tl-none shadow-sm"
                  : "bg-amber-400 text-emerald-950 rounded-tr-none shadow font-semibold"
              }`}>
                {/* Message Header icon representation representing sender */}
                <div className="flex items-center space-x-1 mb-1.5 text-[10px] opacity-75">
                  <span className="font-semibold block">
                    {isBot ? "👨🔬 কৃষি ডাক্তার" : "👨🌾 আপনি"}
                  </span>
                  <span>•</span>
                  <span>{m.timestamp}</span>
                </div>

                {/* Styled text contents representation */}
                <div className="space-y-0.5">
                  {isBot ? renderMessageContent(m.text) : <p className="text-xs sm:text-sm">{m.text}</p>}
                </div>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-emerald-900/40 border border-emerald-800/40 text-emerald-200 rounded-2xl p-4 rounded-tl-none space-y-2 max-w-[80%] flex items-center space-x-2">
              <RefreshCw className="w-4 h-4 text-amber-400 animate-spin" />
              <span className="text-xs font-semibold text-emerald-200">উপযুক্ত ডাক্তারের পরামর্শ খোঁজা হচ্ছে...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Recommended Quick Suggestions */}
      <div className="px-4 py-2 border-t border-emerald-950/40 bg-emerald-900/35 overflow-x-auto whitespace-nowrap scrollbar-none flex items-center space-x-2">
        <span className="text-[10px] text-emerald-300 font-bold uppercase shrink-0">দ্রুত খুঁজুন:</span>
        {quickQuestions.map((q, id) => (
          <button
            key={id}
            onClick={() => handleSendMessage(q.substring(2))}
            disabled={isLoading}
            className="text-[11px] bg-emerald-800/60 border border-emerald-700/60 text-emerald-100 hover:text-white hover:bg-emerald-700 hover:scale-103 py-1.5 px-3 rounded-full transition-all cursor-pointer inline-block shrink-0"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Footer input form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputValue);
        }}
        className="p-3 bg-emerald-950 border-t border-emerald-900 flex items-center space-x-2"
      >
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={isLoading}
          placeholder="সবুজ পাতার দাগ বা ফসলের নাম লিখে জিজ্ঞাসা করুন..."
          className="flex-1 bg-emerald-900/60 border border-emerald-800 text-white rounded-xl py-2.5 px-4 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 placeholder-emerald-400"
        />
        <button
          type="submit"
          disabled={!inputValue.trim() || isLoading}
          className="p-3 bg-amber-400 hover:bg-amber-300 text-emerald-950 rounded-xl transition-all shadow-md focus:outline-none disabled:opacity-50 flex items-center justify-center cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
