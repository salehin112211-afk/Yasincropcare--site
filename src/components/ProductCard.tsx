/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Star, ShieldAlert, Sprout, ShoppingCart, Info } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
  product: Product;
  onOpenDetails: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  key?: any;
}

export default function ProductCard({ product, onOpenDetails, onAddToCart }: ProductCardProps) {
  // Translate stock status helper
  const renderStockBadge = (status: "available" | "low" | "out") => {
    switch (status) {
      case "available":
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-100">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse mr-1" />
            স্টক আছে
          </span>
        );
      case "low":
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-100 pb-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-1" />
            সীমিত স্টক
          </span>
        );
      case "out":
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 text-[10px] font-bold border border-red-100 pb-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1" />
            স্টক শেষ
          </span>
        );
    }
  };

  return (
    <div className={`bg-white rounded-2xl border ${product.isPopular ? "border-amber-450/40 shadow-md ring-1 ring-amber-400/20" : "border-gray-100 shadow-sm"} hover:shadow-xl hover:border-emerald-200 transition-all duration-300 flex flex-col h-full group relative overflow-hidden`}>
      {/* Absolute category badge overlay */}
      <span className="absolute top-3 left-3 bg-emerald-950/90 backdrop-blur-md text-amber-300 text-[10px] font-black px-2.5 py-1 rounded-full shadow-md tracking-wide z-10">
        {product.category}
      </span>

      {/* Popular overlay tag */}
      {product.isPopular && (
        <span className="absolute top-3 right-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-md tracking-wide z-10 flex items-center space-x-1 border border-amber-400/30 animate-pulse">
          <span>🔥</span>
          <span>জনপ্রিয় ওষুধ</span>
        </span>
      )}

      {/* Visual illustration slot */}
      <div className="bg-gradient-to-tr from-emerald-50/50 to-teal-50/30 h-40 flex items-center justify-center relative cursor-pointer overflow-hidden" onClick={() => onOpenDetails(product)}>
        {product.image && (product.image.startsWith("http://") || product.image.startsWith("https://") || product.image.startsWith("/")) ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="text-6xl transform group-hover:scale-115 transition-transform duration-300 filter drop-shadow">
            {product.image || "🌱"}
          </div>
        )}
        
        {/* Subtle grid accent overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-transparent via-transparent to-emerald-500/5 opacity-50 pointer-events-none" />
      </div>

      {/* Card Metadata contents */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">
            {product.companyName}
          </span>
          {renderStockBadge(product.stockStatus)}
        </div>

        <h3 
          className="text-base font-extrabold text-gray-900 group-hover:text-emerald-700 transition-colors cursor-pointer line-clamp-1 mb-1"
          onClick={() => onOpenDetails(product)}
        >
          {product.name}
        </h3>

        {/* Crop tags list */}
        <div className="flex flex-wrap gap-1 mb-3">
          {product.targetCrop.split(",").slice(0, 3).map((crop, id) => (
            <span key={id} className="text-[10px] bg-emerald-50 text-emerald-800 font-semibold px-2 py-0.5 rounded-md">
              🎯 {crop.trim()}
            </span>
          ))}
        </div>

        {/* Ratings block */}
        <div className="flex items-center space-x-1 mb-4 text-xs">
          <div className="flex items-center text-amber-400">
            <Star className="w-3.5 h-3.5 fill-current" />
          </div>
          <span className="font-bold text-gray-700">{product.rating || "4.5"}</span>
          <span className="text-gray-400">({product.reviews?.length || 0} মতামত)</span>
        </div>

        {/* Bottom Actions row */}
        <div className="mt-auto pt-3 border-t border-gray-100 flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-[9px] text-gray-400 block font-bold uppercase">মূল্য</span>
            <div className="text-lg font-black text-emerald-800 font-mono">
              ৳{product.price}
            </div>
          </div>

          <div className="flex items-center space-x-1.5">
            <button
              onClick={() => onOpenDetails(product)}
              className="p-2 bg-gray-50 text-gray-700 hover:text-emerald-800 hover:bg-emerald-50 border border-gray-100 hover:border-emerald-200. rounded-xl transition-all"
              title="বিস্তারিত তথ্য"
            >
              <Info className="w-4 h-4" />
            </button>
            <button
              onClick={() => onAddToCart(product)}
              disabled={product.stockStatus === "out"}
              className="px-3 py-2 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow hover:shadow-md transition-all flex items-center space-x-1 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>কার্টে নিন</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
