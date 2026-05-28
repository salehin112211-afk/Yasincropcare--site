/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { X, Star, Check, Phone, MessageCircle, ShoppingBag, ShieldAlert, FileText, Send } from "lucide-react";
import { Product, Order } from "../types";

interface ProductDetailsModalProps {
  product: Product;
  onClose: () => void;
  onOrderCompleted: (order: Order) => void;
  onAddToCart: (p: Product) => void;
  onReloadProduct: (productId: string) => void;
}

export default function ProductDetailsModal({
  product,
  onClose,
  onOrderCompleted,
  onAddToCart,
  onReloadProduct
}: ProductDetailsModalProps) {
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<"info" | "order" | "reviews">("info");

  // Order checkout states
  const [customerName, setCustomerName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [note, setNote] = useState<string>("");
  const [shippingMode, setShippingMode] = useState<"cod" | "whatsapp">("cod");
  const [checkoutLoading, setCheckoutLoading] = useState<boolean>(false);

  // Review states
  const [usrName, setUsrName] = useState<string>("");
  const [ratingInput, setRatingInput] = useState<number>(5);
  const [commentInput, setCommentInput] = useState<string>("");
  const [reviewLoading, setReviewLoading] = useState<boolean>(false);

  // Submit standard website Cash-on-Delivery Order
  async function handleCODBooking(e: React.FormEvent) {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      alert("দয়া করে নাম, মোবাইল নম্বর এবং সম্পূর্ণ ঠিকানা সঠিকভাবে লিখুন।");
      return;
    }

    setCheckoutLoading(true);
    try {
      const payload = {
        customerName: customerName,
        phone: phone,
        address: address,
        note: note,
        items: [
          {
            productId: product.id,
            productName: product.name,
            price: product.price,
            quantity: quantity
          }
        ],
        totalAmount: product.price * quantity,
        paymentMethod: "cod"
      };

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const orderData: Order = await res.json();
        onOrderCompleted(orderData);
      } else {
        alert("অর্ডার বুকিং ব্যর্থ হয়েছে। দয়া করে আবার চেষ্টা করুন।");
      }
    } catch (err) {
      console.error(err);
      alert("সার্ভার ত্রুটি। দয়া করে নেটওয়ার্ক চেক করুন।");
    } finally {
      setCheckoutLoading(false);
    }
  }

  // Compose dynamic WhatsApp order message and redirect
  function handleWhatsAppBooking() {
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      alert("দয়া করে আপনার নাম, মোবাইল এবং ঠিকানা পূরণ করুন। এটি আপনার জন্য একটি কাস্টম মেসেজ তৈরি করবে।");
      return;
    }

    const messageText = 
`আসসালামু আলাইকুম ইয়াছিন ক্রপ কেয়ার,
আমি একটি প্রোডাক্ট অর্ডার করতে চাই:
• প্রোডাক্টের নাম: ${product.name}
• পরিমাণ: ${quantity}টি
• মোট মূল্য: ৳${product.price * quantity}
• সারের কোম্পানি: ${product.companyName}

*অর্ডারকারীর তথ্য:*
- নাম: ${customerName}
- মোবাইল নম্বর: ${phone}
- ঠিকানা: ${address}
- বিশেষ অনুরোধ: ${note || "নেই"}`;

    const encodedMessage = encodeURIComponent(messageText);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=+8801300721047&text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  }

  // Handle local user review posting
  async function handleReviewSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!usrName.trim() || !commentInput.trim()) {
      alert("মতামত জানাতে নাম ও মন্তব্য উভয়ই পূরণ করুন।");
      return;
    }

    setReviewLoading(true);
    try {
      const res = await fetch(`/api/products/${product.id}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userName: usrName,
          rating: ratingInput,
          comment: commentInput
        })
      });

      if (res.ok) {
        setUsrName("");
        setCommentInput("");
        onReloadProduct(product.id); // Reload parent components product info
        alert("আপনার মূল্যবান চাষাবাদ মন্তব্য ও রেটিং সফলভাবে যোগ করা হয়েছে!");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setReviewLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl overflow-hidden shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col relative animate-scale-up">
        
        {/* Modal absolute close bar */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-gray-400 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors focus:outline-none"
          title="বন্ধ করুন"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Grid content */}
        <div className="overflow-y-auto flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* Left Column: Media representation and Summary info */}
            <div className="p-6 sm:p-8 bg-gray-50 border-r border-gray-100 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-40 h-40 bg-gradient-to-tr from-emerald-100 to-teal-100 text-7xl rounded-3xl flex items-center justify-center shadow-inner relative overflow-hidden">
                {product.image && (product.image.startsWith("http://") || product.image.startsWith("https://") || product.image.startsWith("/")) ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span>{product.image || "🌱"}</span>
                )}
                <span className="absolute bottom-2 right-2 bg-emerald-950 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {product.category}
                </span>
              </div>

              <div>
                <span className="text-xs text-gray-400 font-bold uppercase">{product.companyName}</span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mt-0.5">{product.name}</h2>
                <div className="text-2xl font-black text-emerald-800 font-mono mt-1">
                  ৳{product.price}
                </div>
              </div>

              {/* Quantity Changer */}
              <div className="bg-white border border-gray-200 rounded-2xl p-3 shadow-sm w-full max-w-xs flex items-center justify-between">
                <span className="text-xs text-gray-600 font-bold">অর্ডার পরিমাণ:</span>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1 px-3 bg-gray-100 text-gray-800 hover:bg-emerald-50 hover:text-emerald-800 rounded-lg text-lg font-bold"
                  >
                    -
                  </button>
                  <span className="font-extrabold text-md font-mono text-emerald-950">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1 px-3 bg-gray-100 text-gray-800 hover:bg-emerald-50 hover:text-emerald-800 rounded-lg text-lg font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Total Price Calculator display */}
              <div className="w-full max-w-xs text-sm border-t border-gray-200 pt-3">
                <div className="flex justify-between text-gray-600 font-semibold">
                  <span>মোট সাব-টোটাল:</span>
                  <span className="font-bold text-emerald-900 font-mono">৳{product.price * quantity}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Dynamic Action Area */}
            <div className="p-6 sm:p-8 flex flex-col h-full bg-white">
              
              {/* Internal tabs selector */}
              <div className="flex border-b border-gray-100 pb-3 mb-5 space-x-1">
                <button
                  onClick={() => setActiveTab("info")}
                  className={`flex-1 text-center py-2 text-xs sm:text-sm font-extrabold rounded-xl transition-all ${
                    activeTab === "info" ? "bg-emerald-800 text-white shadow" : "text-gray-500 hover:bg-gray-50"
                  }`}
                >
                  📝 ব্যবহার বিধি
                </button>
                <button
                  onClick={() => setActiveTab("order")}
                  className={`flex-1 text-center py-2 text-xs sm:text-sm font-extrabold rounded-xl transition-all ${
                    activeTab === "order" ? "bg-emerald-800 text-white shadow" : "text-gray-500 hover:bg-gray-50"
                  }`}
                >
                  📦 এটি কিনুন
                </button>
                <button
                  onClick={() => setActiveTab("reviews")}
                  className={`flex-1 text-center py-2 text-xs sm:text-sm font-extrabold rounded-xl transition-all ${
                    activeTab === "reviews" ? "bg-emerald-800 text-white shadow" : "text-gray-500 hover:bg-gray-50"
                  }`}
                >
                  💭 চাষীদের মন্তব্য
                </button>
              </div>

              {/* TAB CONTENT: Basic Diagnostics info */}
              {activeTab === "info" && (
                <div className="space-y-4">
                  {/* Disease Targeted / Crop list */}
                  <div className="grid grid-cols-2 gap-3 bg-emerald-55/40 p-4 border border-emerald-100 rounded-2xl">
                    <div>
                      <span className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider block">সহায়ক ফসল</span>
                      <p className="text-xs sm:text-sm font-bold text-emerald-950 mt-0.5">{product.targetCrop}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider block">কোন রোগবালাই দমন করে</span>
                      <p className="text-xs sm:text-sm font-bold text-emerald-950 mt-0.5">{product.diseaseControl}</p>
                    </div>
                  </div>

                  {/* Dosage & Usage */}
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-gray-500 block">ব্যবহারের সঠিক ডোজ/মাত্রা:</span>
                    <p className="text-sm font-black text-emerald-800">{product.dosageAmount}</p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs font-bold text-gray-500 block">বিস্তারিত চাষাবাদ ব্যবহারের পরামর্শ:</span>
                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{product.usageInstructions}</p>
                  </div>

                  {/* Side Effects Warnings */}
                  {product.sideEffectsWarning && (
                    <div className="bg-red-50 border border-red-100 p-4 rounded-2xl flex items-start space-x-3">
                      <ShieldAlert className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-bold text-red-800">ব্যবহারকারী কৃষকদের জন্য সতর্কতা সংকেত:</h4>
                        <p className="text-[11px] text-red-700 leading-relaxed mt-0.5">{product.sideEffectsWarning}</p>
                      </div>
                    </div>
                  )}

                  {/* Add to Cart fast CTA */}
                  <div className="pt-4 border-t border-gray-100">
                    <button
                      onClick={() => onAddToCart(product)}
                      disabled={product.stockStatus === "out"}
                      className="w-full bg-emerald-800 hover:bg-emerald-700 text-white font-bold py-3 rounded-2xl transition-all shadow text-sm disabled:opacity-50 flex items-center justify-center space-x-1.5 cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>আমার শপিং কার্টে যুক্ত করুন</span>
                    </button>
                  </div>
                </div>
              )}

              {/* TAB CONTENT: Secure Booking form */}
              {activeTab === "order" && (
                <div className="space-y-4">
                  {/* Delivery Mode selector toggle */}
                  <div className="grid grid-cols-2 gap-2 bg-gray-50 p-1.5 rounded-xl border border-gray-100">
                    <button
                      type="button"
                      onClick={() => setShippingMode("cod")}
                      className={`text-center py-1.5 text-xs font-bold rounded-lg ${
                        shippingMode === "cod" ? "bg-white text-emerald-800 shadow-sm" : "text-gray-500"
                      }`}
                    >
                      💵 ক্যাশ অন ডেলিভারি (COD)
                    </button>
                    <button
                      type="button"
                      onClick={() => setShippingMode("whatsapp")}
                      className={`text-center py-1.5 text-xs font-bold rounded-lg ${
                        shippingMode === "whatsapp" ? "bg-white text-emerald-800 shadow-sm" : "text-gray-500"
                      }`}
                    >
                      💬 হোয়াটসঅ্যাপ অর্ডার
                    </button>
                  </div>

                  <form onSubmit={handleCODBooking} className="space-y-3">
                    <div>
                      <label className="text-xs text-gray-500 font-bold block mb-1">আপনার নাম (ইংরেজী অথবা বাংলায়)</label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="উদা: আব্দুল করিম মন্ডল"
                        className="w-full bg-gray-55/60 border border-gray-200 text-gray-800 rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-emerald-700 text-xs sm:text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs text-gray-500 font-bold block mb-1">ফোন / মোবাইল নম্বর</label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="উদা: 017XXXXXXXX"
                          className="w-full bg-gray-55/60 border border-gray-200 text-gray-800 rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-emerald-700 text-xs sm:text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-500 font-bold block mb-1">অনুমতি ও অনুরোধ নোট (ঐচ্ছিক)</label>
                        <input
                          type="text"
                          value={note}
                          onChange={(e) => setNote(e.target.value)}
                          placeholder="উদা: দ্রুত পাঠালে ভালো হয়।"
                          className="w-full bg-gray-55/60 border border-gray-200 text-gray-800 rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-emerald-700 text-xs sm:text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs text-gray-500 font-bold block mb-1">ডেলিভারি ঠিকানা (গ্রাম, ইউনিয়ন, থানা, জেলা)</label>
                      <textarea
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        rows={2}
                        placeholder="উদা: গ্রাম: বাগদা, ডাকঘর: গোবিন্দগঞ্জ, থানা: গোবিন্দগঞ্জ, জেলা: গাইবান্ধা"
                        className="w-full bg-gray-55/60 border border-gray-200 text-gray-800 rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-emerald-700 text-xs sm:text-sm"
                      />
                    </div>

                    {shippingMode === "cod" ? (
                      <button
                        type="submit"
                        disabled={checkoutLoading || product.stockStatus === "out"}
                        className="w-full bg-emerald-800 hover:bg-emerald-700 text-white font-bold py-3 rounded-2xl shadow transition-all text-xs sm:text-sm cursor-pointer disabled:opacity-50"
                      >
                        {checkoutLoading ? "অর্ডার নেওয়া হচ্ছে..." : "অর্ডার করুন (ক্যাশ অন ডেলিভারি)"}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleWhatsAppBooking}
                        disabled={product.stockStatus === "out"}
                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-2xl shadow transition-all text-xs sm:text-sm cursor-pointer flex items-center justify-center space-x-1.5 disabled:opacity-50"
                      >
                        <MessageCircle className="w-5 h-5" />
                        <span>হোয়াটসঅ্যাপ-এ সরাসরি অর্ডার করুন</span>
                      </button>
                    )}
                  </form>
                </div>
              )}

              {/* TAB CONTENT: Customer reviews and write list */}
              {activeTab === "reviews" && (
                <div className="space-y-4 flex-1 flex flex-col overflow-hidden">
                  
                  {/* Reviews list log */}
                  <div className="flex-1 overflow-y-auto space-y-2 max-h-[160px] scrollbar-none pr-1">
                    {product.reviews && product.reviews.length > 0 ? (
                      product.reviews.map((r) => (
                        <div key={r.id} className="bg-gray-50 border border-gray-100 p-3 rounded-xl space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-gray-800">{r.userName}</span>
                            <div className="flex items-center text-amber-400 space-x-0.5">
                              {Array.from({ length: r.rating }).map((_, i) => (
                                <Star key={i} className="w-3 h-3 fill-current" />
                              ))}
                            </div>
                          </div>
                          <p className="text-[11px] text-gray-600 leading-relaxed">{r.comment}</p>
                          <span className="block text-[9px] text-gray-400 font-semibold">{r.date}</span>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-gray-400 text-center py-4 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                        এখন পর্যন্ত এই সারের কোনো চাষী রিভিউ প্রকাশ করেননি। প্রথম রিভিউকারী হোন!
                      </p>
                    )}
                  </div>

                  {/* Add review form */}
                  <form onSubmit={handleReviewSubmit} className="pt-3 border-t border-gray-100 space-y-2">
                    <h4 className="text-xs font-bold text-gray-800">আপনার নিজস্ব মতামত যোগ করুন:</h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        required
                        value={usrName}
                        onChange={(e) => setUsrName(e.target.value)}
                        placeholder="আপনার নাম"
                        className="bg-gray-55/60 border border-gray-200 text-gray-800 rounded-lg py-1.5 px-3 focus:outline-none focus:ring-1 focus:ring-emerald-700 text-xs w-full"
                      />

                      {/* Stars Rating selection */}
                      <div className="flex items-center space-x-2">
                        <span className="text-[11px] text-gray-500 font-bold">রেটিং:</span>
                        <div className="flex items-center space-x-1 text-amber-400">
                          {[1, 2, 3, 4, 5].map((val) => (
                            <button
                              key={val}
                              type="button"
                              onClick={() => setRatingInput(val)}
                              className="focus:outline-none"
                            >
                              <Star className={`w-4 h-4 ${val <= ratingInput ? "fill-current text-amber-400" : "text-gray-300"}`} />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        required
                        value={commentInput}
                        onChange={(e) => setCommentInput(e.target.value)}
                        placeholder="আপনার ফসল বা ফলাফল নিয়ে মন্তব্য লিখুন..."
                        className="flex-1 bg-gray-55/60 border border-gray-200 text-gray-800 rounded-lg py-1.5 px-3 focus:outline-none focus:ring-1 focus:ring-emerald-700 text-xs"
                      />
                      <button
                        type="submit"
                        disabled={reviewLoading}
                        className="p-1.5 px-3.5 bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-all flex items-center justify-center cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </form>
                </div>
              )}

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
