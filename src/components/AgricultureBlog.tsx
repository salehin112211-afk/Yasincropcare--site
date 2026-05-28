/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { BookOpen, Calendar, User, Clock, ArrowRight, X, Heart, Sparkles } from "lucide-react";
import { BlogPost } from "../types";

interface AgricultureBlogProps {
  blogs: BlogPost[];
}

export default function AgricultureBlog({ blogs }: AgricultureBlogProps) {
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [likes, setLikes] = useState<Record<string, number>>({});

  function handleLike(blogId: string, e: React.MouseEvent) {
    e.stopPropagation();
    setLikes((prev) => ({
      ...prev,
      [blogId]: (prev[blogId] || 0) + 1
    }));
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Blog Section Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-emerald-100 pb-4 mb-4">
        <div>
          <div className="flex items-center space-x-1.5 text-xs font-bold text-emerald-800 uppercase tracking-wide">
            <BookOpen className="w-4 h-4 animate-bounce" />
            <span>আধুনিক চাষাবাদ সংকলন</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-emerald-950 mt-0.5">কৃষি গবেষণা, ফসল যত্ন ও রোগবালাই প্রতিকার ব্লগ</h2>
        </div>
        <span className="text-xs text-gray-500 font-semibold bg-emerald-50 px-3 py-1.5 rounded-full mt-2 md:mt-0 max-w-max">
          নিয়মিত আপডেটকৃত কৃষি ব্লগ
        </span>
      </div>

      {/* Grid of articles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs.map((post) => (
          <div
            key={post.id}
            onClick={() => setSelectedBlog(post)}
            className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full group cursor-pointer"
          >
            {/* Expanded emoji illustration header */}
            <div className="bg-gradient-to-tr from-emerald-100/50 to-teal-100/40 h-44 flex items-center justify-center relative">
              <span className="text-6xl transform group-hover:scale-115 transition-transform duration-300 filter drop-shadow">
                {post.image || "🌾"}
              </span>
              <span className="absolute bottom-3 left-3 bg-emerald-900 text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-full shadow">
                {post.category}
              </span>
            </div>

            {/* Post details */}
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex items-center space-x-3 text-[10px] text-gray-400 font-bold mb-2">
                <span className="flex items-center space-x-1">
                  <Calendar className="w-3 h-3" />
                  <span>{post.date}</span>
                </span>
                <span>•</span>
                <span className="flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>{post.readTime}</span>
                </span>
              </div>

              <h3 className="text-base font-extrabold text-gray-900 group-hover:text-emerald-700 transition-colors line-clamp-2 leading-snug mb-2">
                {post.title}
              </h3>

              <p className="text-xs text-gray-500 leading-relaxed line-clamp-3 mb-4">
                {post.excerpt}
              </p>

              {/* Read button / Love reaction */}
              <div className="mt-auto pt-3 border-t border-gray-50 flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs font-bold text-emerald-800">
                  <span>বিস্তারিত পড়ুন</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                </div>

                <button
                  onClick={(e) => handleLike(post.id, e)}
                  className="flex items-center space-x-1 text-xs text-red-500 bg-red-50 hover:bg-red-100 px-2.5 py-1 rounded-full border border-red-100/55 transition-all"
                >
                  <Heart className={`w-3.5 h-3.5 ${likes[post.id] ? "fill-current" : ""}`} />
                  <span className="font-bold">{likes[post.id] || 0}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ARTICLE READER MODAL OVERLAY */}
      {selectedBlog && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col relative animate-scale-up">
            
            {/* Absolute close */}
            <button
              onClick={() => setSelectedBlog(null)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors z-10 focus:outline-none"
              title="বন্ধ করুন"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="overflow-y-auto p-6 sm:p-8 space-y-5">
              
              {/* Category tag */}
              <span className="inline-block bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded-full border border-emerald-100/60 uppercase">
                🏷️ {selectedBlog.category}
              </span>

              <h2 className="text-xl sm:text-2xl font-black text-emerald-950 leading-tight">
                {selectedBlog.title}
              </h2>

              {/* Metadata */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 border-y border-gray-100 py-3 font-semibold">
                <span className="flex items-center space-x-1 text-emerald-800">
                  <User className="w-4 h-4 text-emerald-600" />
                  <span>লেখক: {selectedBlog.author}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>তারিখ: {selectedBlog.date}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>পড়তে সময়: {selectedBlog.readTime}</span>
                </span>
              </div>

              {/* Interactive banner block */}
              <div className="bg-gradient-to-tr from-emerald-50 to-teal-50 border border-emerald-100/50 p-6 rounded-2xl flex items-center justify-center text-5xl">
                <span>{selectedBlog.image || "🌾"}</span>
              </div>

              {/* Main content body (Bengali) */}
              <div className="text-xs sm:text-sm text-gray-700 whitespace-pre-line leading-relaxed space-y-4">
                {selectedBlog.content}
              </div>

              {/* Footer advice banner */}
              <div className="pt-4 border-t border-gray-100 bg-gradient-to-r from-emerald-50/50 to-teal-50/50 p-4 rounded-2xl flex items-center space-x-3 text-xs text-emerald-900">
                <span className="bg-emerald-800 text-white p-2 rounded-xl text-md font-bold">💡</span>
                <p>
                  প্রিয় কৃষক ভাই, এই ব্লগের পরামর্শ নিয়ে কোনো জিজ্ঞাসা থাকলে স্ক্রীনের আমাদের <strong>সহকারী চাষ চ্যাটবট</strong>-এ এখনই প্রশ্ন করুন।
                </p>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
