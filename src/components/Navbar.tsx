/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sprout, ShoppingCart, User, Settings, Info, CloudRain, Table } from "lucide-react";
import YasinLogo from "./YasinLogo";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  openCart: () => void;
  isLoggedIn: boolean;
  userRole: "admin" | "manager" | "user" | null;
  onLogout: () => void;
  onOpenLogin: () => void;
  siteName?: string;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  cartCount,
  openCart,
  isLoggedIn,
  userRole,
  onLogout,
  onOpenLogin,
  siteName
}: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 bg-emerald-900/90 backdrop-blur-md text-white border-b border-emerald-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand Name */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab("home")}>
            <div className="p-1.5 bg-white rounded-full shadow-inner transform hover:rotate-6 hover:scale-105 transition-all">
              <YasinLogo size={40} />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight block text-white">{siteName || "ইয়াছিন ক্রপ কেয়ার"}</span>
              <span className="text-[10px] text-emerald-200 block -mt-1 tracking-widest font-mono">YASIN CROP CARE</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            <button
              onClick={() => setActiveTab("home")}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "home" ? "bg-emerald-800 text-white shadow-inner" : "text-emerald-100 hover:bg-emerald-800/50 hover:text-white"
              }`}
            >
              🏠 হোম
            </button>
            <button
              onClick={() => setActiveTab("products")}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "products" ? "bg-emerald-800 text-white shadow-inner" : "text-emerald-100 hover:bg-emerald-800/50 hover:text-white"
              }`}
            >
              💊 ওষুধ ও সার
            </button>
            <button
              onClick={() => setActiveTab("blog")}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "blog" ? "bg-emerald-800 text-white shadow-inner" : "text-emerald-100 hover:bg-emerald-800/50 hover:text-white"
              }`}
            >
              📚 কৃষি ব্লগ
            </button>
            <button
              onClick={() => setActiveTab("weather")}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "weather" ? "bg-emerald-800 text-white shadow-inner" : "text-emerald-100 hover:bg-emerald-800/50 hover:text-white"
              }`}
            >
              🌦️ আবহাওয়া
            </button>
            <button
              onClick={() => {
                setActiveTab("home");
                setTimeout(() => {
                  const el = document.getElementById("contact-us-section");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth" });
                  }
                }, 100);
              }}
              className="px-3 py-2 rounded-lg text-sm font-medium transition-all text-emerald-100 hover:bg-emerald-800/50 hover:text-white"
            >
              📞 যোগাযোগ
            </button>
          </div>

          {/* Action Icons and Profile */}
          <div className="flex items-center space-x-3">
            {/* Shopping Cart button */}
            <button
              onClick={openCart}
              className="relative p-2 text-emerald-100 hover:text-white hover:bg-emerald-800 rounded-lg transition-colors focus:outline-none"
              title="শপিং কার্ট"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/3 -translate-y-1/3 bg-red-600 rounded-full animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Auth / Admin Button */}
            {isLoggedIn ? (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setActiveTab("admin")}
                  className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                    activeTab === "admin"
                      ? "bg-amber-500 text-emerald-950 border-amber-400"
                      : "bg-emerald-800/40 border-emerald-700 text-amber-300 hover:bg-emerald-800"
                  } transition-all`}
                >
                  <Settings className="w-3.5 h-3.5 animate-spin-slow" />
                  <span>{userRole === "admin" ? "সুপার এডমিন" : "ম্যানেজার"} প্যানেল</span>
                </button>
                <button
                  onClick={onLogout}
                  className="px-2.5 py-1.5 bg-red-800/40 hover:bg-red-700 border border-red-700 rounded-lg text-xs font-semibold text-red-100 transition-colors"
                >
                  লগআউট
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenLogin}
                className="flex items-center space-x-1.5 px-3.5 py-1.5 bg-white text-emerald-900 rounded-lg text-sm font-semibold hover:bg-amber-400 hover:text-emerald-950 shadow transition-all duration-300"
              >
                <User className="w-4 h-4" />
                <span>লগইন / এডমিন</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile bottom-navigation floating bar for effortless peasant crop use */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-emerald-950/95 backdrop-blur-md border-t border-emerald-800 shadow-2xl py-2 px-4 flex justify-around items-center z-50">
        <button
          onClick={() => setActiveTab("home")}
          className={`flex flex-col items-center space-y-0.5 text-[10px] ${activeTab === "home" ? "text-amber-400 font-bold" : "text-emerald-100"}`}
        >
          <span className="text-lg">🏠</span>
          <span>হোম</span>
        </button>
        <button
          onClick={() => setActiveTab("products")}
          className={`flex flex-col items-center space-y-0.5 text-[10px] ${activeTab === "products" ? "text-amber-400 font-bold" : "text-emerald-100"}`}
        >
          <span className="text-lg">💊</span>
          <span>ওষুধ ও সার</span>
        </button>
        <button
          onClick={() => setActiveTab("blog")}
          className={`flex flex-col items-center space-y-0.5 text-[10px] ${activeTab === "blog" ? "text-amber-400 font-bold" : "text-emerald-100"}`}
        >
          <span className="text-lg">📚</span>
          <span>ব্লগ</span>
        </button>
        <button
          onClick={() => setActiveTab("weather")}
          className={`flex flex-col items-center space-y-0.5 text-[10px] ${activeTab === "weather" ? "text-amber-400 font-bold" : "text-emerald-100"}`}
        >
          <span className="text-lg">🌦️</span>
          <span>আবহাওয়া</span>
        </button>
        <button
          onClick={() => {
            setActiveTab("home");
            setTimeout(() => {
              const el = document.getElementById("contact-us-section");
              if (el) {
                el.scrollIntoView({ behavior: "smooth" });
              }
            }, 100);
          }}
          className="flex flex-col items-center space-y-0.5 text-[10px] text-emerald-100 hover:text-amber-400"
        >
          <span className="text-lg">📞</span>
          <span>যোগাযোগ</span>
        </button>
        {isLoggedIn ? (
          <button
            onClick={() => setActiveTab("admin")}
            className={`flex flex-col items-center space-y-0.5 text-[10px] ${activeTab === "admin" ? "text-amber-400 font-bold" : "text-emerald-100"}`}
          >
            <span className="text-lg">🔐</span>
            <span>প্যানেল</span>
          </button>
        ) : (
          <button
            onClick={onOpenLogin}
            className="flex flex-col items-center space-y-0.5 text-[10px] text-emerald-100 hover:text-white"
          >
            <span className="text-lg">🔑</span>
            <span>এডমিন</span>
          </button>
        )}
      </div>
    </nav>
  );
}
