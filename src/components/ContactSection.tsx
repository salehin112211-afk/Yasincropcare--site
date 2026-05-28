/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Phone, MessageCircle, Facebook, MapPin, Send, HelpCircle, AlertCircle, Mail } from "lucide-react";

interface ContactSectionProps {
  siteName: string;
  phone: string;
  whatsapp: string;
  facebook: string;
  address: string;
}

export default function ContactSection({ siteName, phone, whatsapp, facebook, address }: ContactSectionProps) {
  const [name, setName] = useState<string>("");
  const [phoneVal, setPhoneVal] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [subject, setSubject] = useState<string>("ধানের পাতাপোড়া প্রতিকার");
  const [message, setMessage] = useState<string>(" ");
  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phoneVal.trim() || !message.trim()) {
      alert("দয়া করে প্রয়োজনীয় তথ্যগুলো পূরণ করুন।");
      return;
    }

    setLoading(true);
    setSuccess(false);

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone: phoneVal, email, subject, message })
      });

      if (res.ok) {
        setName("");
        setPhoneVal("");
        setEmail("");
        setMessage("");
        setSuccess(true);
      } else {
        alert("বার্তা প্রেরণে ত্রুটি হয়েছে। দয়া করে আবার চেষ্টা করুন।");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Left Column: Contact information cards */}
      <div className="lg:col-span-5 space-y-4">
        
        {/* Branch Title card */}
        <div className="bg-gradient-to-br from-emerald-950 to-emerald-900 text-white rounded-3xl p-6 sm:p-8 border border-emerald-800 shadow-xl space-y-5">
          <div>
            <span className="text-xs text-amber-300 font-bold tracking-wider uppercase block">প্রধান কার্যালয়</span>
            <h2 className="text-xl sm:text-2xl font-black mt-0.5">{siteName}</h2>
            <div className="mt-2 pt-2 border-t border-emerald-850 text-xs text-emerald-100">
              <span className="text-[10px] text-emerald-300 block uppercase font-bold">সার্বক্ষণিক হেল্পলাইন:</span>
              <span className="font-bold text-amber-300 text-sm">{phone}</span>
            </div>
          </div>

          <div className="space-y-4 text-xs sm:text-sm">
            <div className="flex items-start space-x-3.5">
              <MapPin className="w-5 h-5 text-amber-300 flex-shrink-0 mt-0.5" />
              <p className="leading-relaxed font-semibold">
                {address}
              </p>
            </div>

            <div className="flex items-center space-x-3.5">
              <Phone className="w-5 h-5 text-amber-300 flex-shrink-0" />
              <a href={`tel:${phone}`} className="hover:underline font-bold font-mono">{phone}</a>
            </div>

            <div className="flex items-center space-x-3.5">
              <MessageCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 animate-pulse" />
              <a href={`https://wa.me/88${whatsapp}`} target="_blank" rel="noreferrer" className="hover:underline font-bold font-mono">
                {whatsapp} (হোয়াটসঅ্যাপ)
              </a>
            </div>

            <div className="flex items-center space-x-3.5">
              <Mail className="w-5 h-5 text-amber-300 flex-shrink-0" />
              <a href="mailto:yasincropcare@gmail.com" className="hover:underline font-semibold text-xs sm:text-sm">
                yasincropcare@gmail.com
              </a>
            </div>

            <div className="flex items-center space-x-3.5">
              <Facebook className="w-5 h-5 text-sky-400 flex-shrink-0" />
              <a href={facebook} target="_blank" rel="noreferrer" className="hover:underline font-semibold text-[11px] sm:text-xs truncate">
                {facebook}
              </a>
            </div>
          </div>
        </div>

        {/* Quick Help Box */}
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-3xl p-5 flex items-start space-x-3.5">
          <HelpCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="space-y-0.5 text-xs sm:text-sm">
            <h4 className="font-bold text-amber-800">পরামর্শ কখন পাবেন?</h4>
            <p className="text-gray-700 leading-relaxed">
              যেকোনো ফসলের পাতার রোগবালাই বা কুঁকড়ানো সমস্যার সমাধান সাবমিট করলে আমাদের কৃষি অফিসাররা দ্রুত উত্তর দিয়ে থাকেন।
            </p>
          </div>
        </div>

        {/* Google Maps mock location indicator card */}
        <div className="bg-emerald-950 border border-emerald-900 rounded-3xl p-5 relative overflow-hidden h-48 flex flex-col justify-between text-white shadow-lg">
          <div className="z-10 space-y-1">
            <span className="text-[10px] text-amber-300 font-bold uppercase tracking-wider block">অবস্থান ঠিকানা</span>
            <h4 className="text-sm font-bold text-slate-100">{address}</h4>
          </div>

          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-900/25 to-teal-500/10 pointer-events-none" />

          <div className="z-10 flex justify-between items-center text-xs border-t border-emerald-900 pt-3 mt-4">
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(address)}`}
              target="_blank"
              rel="noreferrer"
              className="text-amber-300 hover:underline font-bold"
            >
              গুগল ম্যাপে দেখুন ও রুট খুঁজুন
            </a>
            <span className="text-emerald-500 text-[10px] font-bold uppercase">{siteName}</span>
          </div>
        </div>
      </div>

      {/* Right Column: Contact form submission */}
      <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-emerald-100 shadow-xl space-y-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-emerald-950">যেকোনো শস্য সমস্যা বা অনুসন্ধান বার্তা পাঠান</h2>
          <p className="text-xs text-gray-500 mt-1">আপনার অভিযোগ বা ওষুধের পরামর্শ সরাসরি বিশেষজ্ঞদের কাছে পাঠাতে নিচের ফর্মটি ব্যবহার করুন।</p>
        </div>

        {success && (
          <div className="p-4 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-2xl flex items-center space-x-3 text-xs sm:text-sm">
            <span className="bg-emerald-600 text-white p-1 rounded-full text-md font-bold">✓</span>
            <p className="font-semibold">আপনার বার্তাটি সফলভাবে প্রেরণ করা হয়েছে! আমাদের টিম শীঘ্রই যোগাযোগ করবে।</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-500 font-bold block mb-1">আপনার নাম *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="উদা: মো: আব্দুর রহমান"
                className="w-full bg-gray-55/65 border border-gray-200 text-gray-800 rounded-xl py-2.5 px-4 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-emerald-700"
              />
            </div>

            <div>
              <label className="text-xs text-gray-500 font-bold block mb-1">মোবাইল নম্বর *</label>
              <input
                type="tel"
                required
                value={phoneVal}
                onChange={(e) => setPhoneVal(e.target.value)}
                placeholder="উদা: 017XXXXXXXX"
                className="w-full bg-gray-55/65 border border-gray-200 text-gray-800 rounded-xl py-2.5 px-4 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-emerald-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-500 font-bold block mb-1">ইমেইল ঠিকানা (ঐচ্ছিক)</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="উদা: user@gmail.com"
                className="w-full bg-gray-55/65 border border-gray-200 text-gray-800 rounded-xl py-2.5 px-4 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-emerald-700"
              />
            </div>

            <div>
              <label className="text-xs text-gray-500 font-bold block mb-1">অনুসন্ধানের বিষয় *</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-gray-55/65 border border-gray-200 text-gray-800 rounded-xl py-2.5 px-3 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-emerald-700"
              >
                <option value="ধানের পাতাপোড়া প্রতিকার">🌾 ধানের পাতাপোড়া প্রতিকার</option>
                <option value="মরিচের পাতা কোঁকড়ানো রোগ">🌶️ মরিচের পাতা কোঁকড়ানো রোগ</option>
                <option value="আলুর নাবি ধসা রোগ">🥔 আলুর নাবি ধসা রোগ</option>
                <option value="সার ও ওষুধের সুষম ডোজ নির্বাচন">🧪 সার ও ওষুধের ডোজ নির্বাচন</option>
                <option value="অর্ডার বা পেমেন্ট সংক্রান্ত">📦 অর্ডার সংক্রান্ত তথ্য</option>
                <option value="অন্যান্য জিজ্ঞাসা">অন্যান্য সাধারণ জিজ্ঞাসা</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-500 font-bold block mb-1">সমস্যার লক্ষণ বা বার্তা বিবরণ *</label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="আপনার ফসল বা সমস্যাটির বিবরণ বাংলায় বিস্তারিত লিখুন..."
              className="w-full bg-gray-55/65 border border-gray-200 text-gray-800 rounded-xl py-2.5 px-4 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-emerald-700"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-emerald-800 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-md transition-all text-xs sm:text-sm cursor-pointer flex items-center space-x-1.5"
            >
              <Send className="w-4 h-4" />
              <span>{loading ? "বার্তা পাঠানো হচ্ছে..." : "বার্তা প্রেরণ করুন"}</span>
            </button>
          </div>
        </form>
      </div>

    </div>
  );
}
