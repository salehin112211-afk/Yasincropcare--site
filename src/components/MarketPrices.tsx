/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TrendingUp, TrendingDown, RefreshCw, Sparkles, Scale } from "lucide-react";
import { MarketPrice } from "../types";

interface MarketPricesProps {
  prices: MarketPrice[];
  onRefresh: () => void;
  loading: boolean;
}

export default function MarketPrices({ prices, onRefresh, loading }: MarketPricesProps) {
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-emerald-100">
      <div className="flex items-center justify-between border-b border-emerald-100 pb-4 mb-6">
        <div>
          <div className="flex items-center space-x-1.5 text-emerald-700 font-bold text-xs uppercase tracking-wider mb-0.5">
            <Sparkles className="w-3.5 h-3.5 animate-pulse text-amber-500" />
            <span>স্মার্ট কৃষি বাজার মনিটর</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-emerald-950">আজকের স্থানীয় পাইকারি কৃষি বাজার দর</h2>
        </div>

        <button
          onClick={onRefresh}
          disabled={loading}
          className="p-2 text-emerald-700 hover:bg-emerald-50 rounded-xl transition-all border border-emerald-100 focus:outline-none flex items-center space-x-1 text-xs font-semibold"
          title="রিফ্রেশ করতে চাপুন"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          <span className="hidden sm:inline">রিফ্রেশ</span>
        </button>
      </div>

      {loading ? (
        <div className="py-12 flex flex-col items-center justify-center space-y-3">
          <RefreshCw className="w-8 h-8 text-emerald-600 animate-spin" />
          <p className="text-emerald-800 text-sm font-medium">আজকের দর তালিকা সংগ্রহ করা হচ্ছে...</p>
        </div>
      ) : prices.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {prices.map((item) => {
            const difference = item.currentPrice - item.prevPrice;
            const absoluteDiff = Math.abs(difference);

            return (
              <div
                key={item.id}
                className="bg-gradient-to-tr from-emerald-50/20 to-teal-50/10 hover:from-emerald-50/40 hover:to-teal-50/30 p-4 rounded-2xl border border-emerald-50/80 hover:border-emerald-200 shadow-sm transition-all flex items-center justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-1.5 text-xs text-emerald-700 font-semibold">
                    <Scale className="w-3.5 h-3.5" />
                    <span>{item.unit}</span>
                  </div>
                  <h3 className="text-base font-bold text-emerald-950">{item.cropName}</h3>
                  <p className="text-[10px] text-gray-500">আপডেট: {item.lastUpdated}</p>
                </div>

                <div className="text-right space-y-1">
                  {/* Todays Price */}
                  <div className="text-xl font-extrabold text-emerald-900 font-mono tracking-tight">
                    ৳{item.currentPrice}
                  </div>

                  {/* Pricing Tendency badge */}
                  <div className="flex items-center justify-end">
                    {item.trend === "up" ? (
                      <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-red-50 text-red-700 text-[10px] font-bold border border-red-100">
                        <TrendingUp className="w-3 h-3 flex-shrink-0" />
                        <span>+{absoluteDiff}৳ বৃদ্ধি</span>
                      </span>
                    ) : item.trend === "down" ? (
                      <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-100">
                        <TrendingDown className="w-3 h-3 flex-shrink-0" />
                        <span>-{absoluteDiff}৳ কমতি</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-100">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping mr-1" />
                        <span>অপরিবর্তিত</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-gray-500 text-sm text-center py-6">কোনো কৃষি বাজার তথ্য পাওয়া যায়নি।</p>
      )}

      {/* Info Footnote */}
      <p className="text-[11px] text-gray-500 mt-5 border-t border-gray-100 pt-3 text-center leading-relaxed">
        * উপরে প্রদর্শিত মূল্যসমূহ গোবিন্দগঞ্জ গাইবান্ধা মহা-পাইকারি বাজার দরের উপর ভিত্তি করে প্রণীত। ক্ষেত্রবিশেষে খুচরা দর সামান্য ভিন্ন হতে পারে।
      </p>
    </div>
  );
}
