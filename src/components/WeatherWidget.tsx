/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { CloudRain, Sun, Wind, Droplets, Info, Sparkles, RefreshCw } from "lucide-react";
import { WeatherInfo } from "../types";

// Full list of 64 districts of Bangladesh grouped by 8 Divisions
const BANGLADESH_DIVISIONS = [
  {
    division: "ঢাকা বিভাগ (Dhaka Division)",
    districts: [
      { value: "Dhaka", label: "ঢাকা (Dhaka)" },
      { value: "Gazipur", label: "গাজীপুর (Gazipur)" },
      { value: "Kishoreganj", label: "কিশোরগঞ্জ (Kishoreganj)" },
      { value: "Manikganj", label: "মানিকগঞ্জ (Manikganj)" },
      { value: "Munshiganj", label: "মুন্সিগঞ্জ (Munshiganj)" },
      { value: "Narayanganj", label: "নারায়ণগঞ্জ (Narayanganj)" },
      { value: "Narsingdi", label: "নরসিংদী (Narsingdi)" },
      { value: "Tangail", label: "টাঙ্গাইল (Tangail)" },
      { value: "Faridpur", label: "ফরিদপুর (Faridpur)" },
      { value: "Gopalganj", label: "গোপালগঞ্জ (Gopalganj)" },
      { value: "Madaripur", label: "মাদারীপুর (Madaripur)" },
      { value: "Rajbari", label: "রাজবাড়ী (Rajbari)" },
      { value: "Shariatpur", label: "শরীয়তপুর (Shariatpur)" }
    ]
  },
  {
    division: "রাজশাহী বিভাগ (Rajshahi Division)",
    districts: [
      { value: "Sherpur_Bogra", label: "শেরপুর, বগুড়া (Sherpur, Bogra)" },
      { value: "Bogra", label: "বগুড়া সদর (Bogra)" },
      { value: "Rajshahi", label: "রাজশাহী (Rajshahi)" },
      { value: "Joypurhat", label: "জয়পুরহাট (Joypurhat)" },
      { value: "Naogaon", label: "নওগাঁ (Naogaon)" },
      { value: "Natore", label: "নাটোর (Natore)" },
      { value: "Nawabganj", label: "চাঁপাইনবাবগঞ্জ (Nawabganj)" },
      { value: "Pabna", label: "পাবনা (Pabna)" },
      { value: "Sirajganj", label: "সিরাজগঞ্জ (Sirajganj)" }
    ]
  },
  {
    division: "ময়মনসিংহ বিভাগ (Mymensingh Division)",
    districts: [
      { value: "Mymensingh", label: "ময়মনসিংহ (Mymensingh)" },
      { value: "Sherpur", label: "শেরপুর টাউন (Sherpur)" },
      { value: "Netrokona", label: "নেত্রকোনা (Netrokona)" },
      { value: "Jamalpur", label: "জামালপুর (Jamalpur)" }
    ]
  },
  {
    division: "রংপুর বিভাগ (Rangpur Division)",
    districts: [
      { value: "Rangpur", label: "রংপুর (Rangpur)" },
      { value: "Gaibandha", label: "গাইবান্ধা (গোবিন্দগঞ্জ - প্রধান শাখা)" },
      { value: "Kurigram", label: "কুড়িগ্রাম (Kurigram)" },
      { value: "Lalmonirhat", label: "লালমনিরহাট (Lalmonirhat)" },
      { value: "Nilphamari", label: "নীলফামারী (Nilphamari)" },
      { value: "Dinajpur", label: "দিনাজপুর (Dinajpur)" },
      { value: "Panchagarh", label: "পঞ্চগড় (Panchagarh)" },
      { value: "Thakurgaon", label: "ঠাকুরগাঁও (Thakurgaon)" }
    ]
  },
  {
    division: "চট্টগ্রাম বিভাগ (Chittagong Division)",
    districts: [
      { value: "Chittagong", label: "চট্টগ্রাম (Chittagong)" },
      { value: "Coxsbazar", label: "কক্সবাজার (Cox's Bazar)" },
      { value: "Bandarban", label: "বান্দরবান (Bandarban)" },
      { value: "Khagrachari", label: "খাগড়াছড়ি (Khagrachari)" },
      { value: "Rangamati", label: "রাঙ্গামাটি (Rangamati)" },
      { value: "Comilla", label: "কুমিল্লা (Comilla)" },
      { value: "Feni", label: "ফেনী (Feni)" },
      { value: "Brahmanbaria", label: "ব্রাহ্মণবাড়ীয়া (Brahmanbaria)" },
      { value: "Noakhali", label: "নোয়াখালী (Noakhali)" },
      { value: "Lakshmipur", label: "লক্ষ্মীপুর (Lakshmipur)" },
      { value: "Chandpur", label: "চাঁদপুর (Chandpur)" }
    ]
  },
  {
    division: "খুলনা বিভাগ (Khulna Division)",
    districts: [
      { value: "Khulna", label: "খুলনা (Khulna)" },
      { value: "Jessore", label: "যশোর (Jessore)" },
      { value: "Satkhira", label: "সাতক্ষীরা (Satkhira)" },
      { value: "Bagerhat", label: "বাগেরহাট (Bagerhat)" },
      { value: "Kushtia", label: "কুষ্টিয়া (Kushtia)" },
      { value: "Meherpur", label: "মেহেরপুর (Meherpur)" },
      { value: "Chuadanga", label: "চুয়াডাঙ্গা (Chuadanga)" },
      { value: "Jhenaidah", label: "ঝিনাইদহ (Jhenaidah)" },
      { value: "Magura", label: "মাগুরা (Magura)" },
      { value: "Narail", label: "নড়াইল (Narail)" }
    ]
  },
  {
    division: "বরিশাল বিভাগ (Barisal Division)",
    districts: [
      { value: "Barisal", label: "বরিশাল (Barisal)" },
      { value: "Bhola", label: "ভোলা (Bhola)" },
      { value: "Jhalokati", label: "ঝালকাঠি (Jhalokati)" },
      { value: "Pirojpur", label: "পিরোজপুর (Pirojpur)" },
      { value: "Barguna", label: "বরগুনা (Barguna)" },
      { value: "Patuakhali", label: "পটুয়াখালী (Patuakhali)" }
    ]
  },
  {
    division: "সিলেট বিভাগ (Sylhet Division)",
    districts: [
      { value: "Sylhet", label: "সিলেট (Sylhet)" },
      { value: "Moulvibazar", label: "মৌলভীবাজার (Moulvibazar)" },
      { value: "Habiganj", label: "হাবিগঞ্জ (Habiganj)" },
      { value: "Sunamganj", label: "সুনামগঞ্জ (Sunamganj)" }
    ]
  }
];

export default function WeatherWidget() {
  const [district, setDistrict] = useState<string>("Sherpur_Bogra");
  const [day, setDay] = useState<string>("today"); // "today", "tomorrow", "3days"
  const [crop, setCrop] = useState<string>("general"); // "general", "rice", "vegetables", "potato", "fruits", "peppers"
  const [weather, setWeather] = useState<WeatherInfo | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  async function fetchAIWeather() {
    setLoading(true);
    try {
      const res = await fetch(`/api/weather?district=${district}&day=${day}&crop=${crop}`);
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      console.error("Error fetching AI weather:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAIWeather();
  }, [district, day, crop]);

  return (
    <div className="bg-gradient-to-br from-emerald-950 to-teal-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-emerald-800/80 relative overflow-hidden" id="weather-section-root">
      {/* Absolute background decorative ambient lights */}
      <div className="absolute right-0 top-0 w-32 h-32 bg-emerald-700/10 rounded-full blur-3xl -mr-10 -mt-10" />
      <div className="absolute left-0 bottom-0 w-24 h-24 bg-teal-500/10 rounded-full blur-2xl -ml-10 -mb-10" />

      {/* Header Container */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between border-b border-emerald-800/60 pb-5 mb-5 space-y-4 xl:space-y-0">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs tracking-wider uppercase">
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span className="bg-amber-400/20 px-2 py-0.5 rounded text-[10px]">Gemini 3.5 AI চালিত</span>
            <span>লাইভ কৃষি আবহাওয়া পরামর্শ</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black mt-1">আবহাওয়ার পূর্বাভাস ও চাষাবাদের সিদ্ধান্ত</h2>
        </div>

        {/* Setup Parameters Selectors */}
        <div className="flex flex-wrap gap-3 items-center justify-start text-xs">
          {/* 64 District Dropdown Selector */}
          <div className="flex flex-col space-y-1">
            <span className="text-[10px] text-emerald-300 font-bold">জেলার অবস্থান নির্বাচন:</span>
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="bg-emerald-900 border border-emerald-700/80 rounded-xl px-2.5 py-1.5 text-xs text-white font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer min-w-[130px]"
            >
              {BANGLADESH_DIVISIONS.map((div) => (
                <optgroup key={div.division} label={div.division} className="bg-emerald-950 font-normal text-emerald-300">
                  {div.districts.map((d) => (
                    <option key={d.value} value={d.value} className="bg-emerald-900 text-white font-semibold">
                      {d.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          {/* Timeframe Selector */}
          <div className="flex flex-col space-y-1">
            <span className="text-[10px] text-emerald-300 font-bold">পূর্বাভাস সময়কাল:</span>
            <select
              value={day}
              onChange={(e) => setDay(e.target.value)}
              className="bg-emerald-900 border border-emerald-700/80 rounded-xl px-2.5 py-1.5 text-xs text-white font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
            >
              <option value="today">আজকের আবহাওয়া (Today)</option>
              <option value="tomorrow">আগামীকালের পূর্বাভাস (Tomorrow)</option>
              <option value="3days">আগামী ৩ দিনের পূর্বাভাস (3-Day)</option>
            </select>
          </div>

          {/* Target Crop Selector */}
          <div className="flex flex-col space-y-1">
            <span className="text-[10px] text-emerald-300 font-bold">অনুকূল ফসল নির্বাচন:</span>
            <select
              value={crop}
              onChange={(e) => setCrop(e.target.value)}
              className="bg-emerald-900 border border-emerald-700/80 rounded-xl px-2.5 py-1.5 text-xs text-white font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
            >
              <option value="general">সাধারণ গাইডেন্স (General)</option>
              <option value="rice">ধান ফসল (Rice Crop)</option>
              <option value="vegetables">শাকসবজি (Vegetables)</option>
              <option value="potato">আলু চাষ (Potato Crop)</option>
              <option value="fruits">আম ও অন্যান্য ফলমুল (Fruits)</option>
              <option value="peppers">মরিচ ও মসলাজাতীয় (Spices)</option>
            </select>
          </div>

          {/* Explicit AI Refresh Button */}
          <div className="flex flex-col justify-end h-full pt-4">
            <button
              onClick={fetchAIWeather}
              disabled={loading}
              className="flex items-center space-x-1.5 bg-gradient-to-r from-amber-450 to-amber-550 active:scale-95 text-emerald-950 font-black rounded-xl px-3 py-1.5 transition-all shadow hover:brightness-110 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>এআই আপডেট নিন</span>
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="py-16 flex flex-col items-center justify-center space-y-3">
          <RefreshCw className="w-9 h-9 text-amber-400 animate-spin" />
          <p className="text-emerald-200 text-sm font-bold">জেমিলাই এআই (Gemini 3.5) থেকে নতুন আবহাওয়া পরামর্শ তৈরি করা হচ্ছে...</p>
        </div>
      ) : weather ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Main Weather Information Showcase Card */}
          <div className="lg:col-span-5 bg-emerald-900/40 rounded-2xl p-5 border border-emerald-800/40 flex items-center justify-between">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <span className="text-xs bg-emerald-500/20 text-emerald-100 font-bold px-2 py-0.5 rounded-full border border-emerald-700">
                  {day === "today" ? "আজ" : day === "tomorrow" ? "আগামীকাল" : "৩ দিনের ট্রেন্ড"}
                </span>
                <span className="text-sm text-emerald-100 font-extrabold">{weather.location || district}</span>
              </div>
              
              <div className="text-5xl font-black text-amber-300 font-mono tracking-tight flex items-start">
                <span>{weather.temp}</span>
                <span className="text-2xl mt-1 ml-0.5">°C</span>
              </div>
              
              <span className="inline-block bg-teal-500/20 text-teal-200 text-xs font-black px-3 py-1 rounded-full border border-teal-800/40">
                ☁️ {weather.condition}
              </span>
            </div>

            {/* Weather condition visual rendering */}
            <div className="p-4 bg-gradient-to-tr from-amber-400/10 to-teal-400/20 rounded-3xl border border-emerald-700/30 shadow-inner">
              {weather.condition.includes("বৃষ্টি") || weather.condition.includes("মেঘ") || weather.condition.includes("ঝড়") ? (
                <CloudRain className="w-16 h-16 text-sky-300 animate-bounce" />
              ) : (
                <Sun className="w-16 h-16 text-amber-300 animate-spin-slow" />
              )}
            </div>
          </div>

          {/* Quick Metrics (Humidity & Wind) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Humidity container */}
            <div className="bg-emerald-900/30 border border-emerald-800/40 p-4 sm:p-5 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 text-emerald-200 mb-1">
                  <Droplets className="w-4 h-4 text-emerald-300" />
                  <span className="text-xs font-bold">আর্দ্রতার পরিমাণ (Humidity)</span>
                </div>
                <p className="text-2xl font-black font-mono text-emerald-50">{weather.humidity}%</p>
              </div>
              <p className="text-[10px] text-teal-300 mt-2">
                {weather.humidity > 75 
                  ? "⚠️ অতিরিক্ত আর্দ্রতা! ছত্রাকের আক্রমণ রুখতে আগাম রিডোমিল স্প্রে রাখুন।" 
                  : "✓ সার প্রয়োগ ও কীটনাশক ছিটানোর জন্য অনুকূল আর্দ্রতা রয়েছে।"}
              </p>
            </div>

            {/* Wind conditions container */}
            <div className="bg-emerald-900/30 border border-emerald-800/40 p-4 sm:p-5 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 text-emerald-200 mb-1">
                  <Wind className="w-4 h-4 text-amber-300" />
                  <span className="text-xs font-bold">বাতাসের গতিবেগ (Wind)</span>
                </div>
                <p className="text-2xl font-black font-mono text-emerald-50">{weather.windSpeed} কিমি/ঘণ্টা</p>
              </div>
              <p className="text-[10px] text-teal-300 mt-2">
                {weather.windSpeed > 15 
                  ? "⚠️ বাতাস প্রবল! ওষুধ স্প্রে করলে বাতাসে উড়ে নষ্ট হবে, পরে স্প্রে করুন।" 
                  : "✓ বাতাসের গতি স্বাভাবিক। বালাইনাশক ও অন্যান্য স্প্রে নিরাপদ গতিতে করা যাবে।"}
              </p>
            </div>
          </div>

          {/* Dynamic AI Expert consultation summary box */}
          <div className="lg:col-span-12 bg-amber-500/10 border border-amber-500/25 rounded-2xl p-5 flex items-start space-x-4">
            <div className="p-2.5 bg-amber-500/20 text-amber-300 rounded-xl flex-shrink-0">
              <Info className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <h4 className="text-sm font-black text-amber-400">এআই কৃষি ডাক্তারের আবহাওয়াকেন্দ্রিক চাষাবাদ নির্দেশনা:</h4>
                <span className="text-[9px] bg-emerald-500/15 text-emerald-300 font-bold px-1.5 py-0.2 rounded border border-emerald-500/20">
                  ফসল: {crop === "general" ? "সব ফসল" : crop === "rice" ? "ধান" : crop === "vegetables" ? "শাকসবজি" : crop === "potato" ? "আলু" : crop === "fruits" ? "ফল বাগান" : "মরিচ ও মসলা"}
                </span>
              </div>
              <p className="text-emerald-50 text-sm leading-relaxed whitespace-pre-line">{weather.advice}</p>
            </div>
          </div>

        </div>
      ) : (
        <p className="text-emerald-200 text-sm text-center py-8">আবহাওয়া তথ্য লোড করা যাচ্ছে না। দয়া করে আবার চেষ্টা করুন।</p>
      )}
    </div>
  );
}
