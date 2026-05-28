/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Sprout,
  Plus,
  Trash2,
  Edit2,
  Table,
  CircleDollarSign,
  ShoppingCart,
  MessageSquare,
  ShieldCheck,
  Compass,
  Phone,
  Check,
  X,
  FileText,
  Send,
  Lock,
  Eye,
  Settings,
  Calculator,
  TrendingUp
} from "lucide-react";
import { Product, Order, ContactMessage, MarketPrice } from "../types";

interface AdminPanelProps {
  products: Product[];
  orders: Order[];
  messages: ContactMessage[];
  marketPrices: MarketPrice[];
  role: "admin" | "manager";
  onProductUpdated: () => void;
  onRefreshOrders: () => void;
  onRefreshMessages: () => void;
  onRefreshPrices: () => void;
  onSettingsUpdated?: () => void;
}

export default function AdminPanel({
  products,
  orders,
  messages,
  marketPrices,
  role,
  onProductUpdated,
  onRefreshOrders,
  onRefreshMessages,
  onRefreshPrices,
  onSettingsUpdated
}: AdminPanelProps) {
  const [activeSubTab, setActiveSubTab] = useState<"dashboard" | "products" | "orders" | "messages" | "settings" | "accounting">("dashboard");

  // Accounting ledger records
  const [ledgerRecords, setLedgerRecords] = useState<{ id: string; title: string; amount: number; type: "income" | "expense"; category: string; date: string }[]>(() => {
    try {
      const saved = localStorage.getItem("yasin_ledger");
      return saved ? JSON.parse(saved) : [
        { id: "led-1", title: "সার দোকান ঘর ভাড়া", amount: 4500, type: "expense", category: "দোকান ভাড়া", date: "২০২৬-০৫-০১" },
        { id: "led-2", title: "কীটনাশক পরিবহন চার্জ", amount: 1200, type: "expense", category: "পরিবহন", date: "২০২৬-০৫-১২" },
        { id: "led-3", title: "সরাসরি প্রেসক্রিপশন ফি", amount: 1500, type: "income", category: "পরামর্শ সেবা", date: "২০২৬-০৫-২৪" }
      ];
    } catch {
      return [];
    }
  });

  const [ledgerTitle, setLedgerTitle] = useState("");
  const [ledgerAmount, setLedgerAmount] = useState<number>(0);
  const [ledgerType, setLedgerType] = useState<"income" | "expense">("expense");
  const [ledgerCategory, setLedgerCategory] = useState("দোকান খরচ");

  // Save ledger in localStorage when updated
  useEffect(() => {
    localStorage.setItem("yasin_ledger", JSON.stringify(ledgerRecords));
  }, [ledgerRecords]);

  // Standard Calculator States
  const [calcDisplay, setCalcDisplay] = useState("");
  const [calcResult, setCalcResult] = useState("");

  // Agri Specialized Calculator States
  const [agriBuyPrice, setAgriBuyPrice] = useState<number>(0);
  const [agriSellPrice, setAgriSellPrice] = useState<number>(0);
  const [agriQty, setAgriQty] = useState<number>(0);

  const [discPrice, setDiscPrice] = useState<number>(0);
  const [discPercent, setDiscPercent] = useState<number>(0);

  const [loanPrincipal, setLoanPrincipal] = useState<number>(0);
  const [loanRate, setLoanRate] = useState<number>(0);
  const [loanMonths, setLoanMonths] = useState<number>(0);

  const handleCalcClick = (val: string) => {
    if (val === "C") {
      setCalcDisplay("");
      setCalcResult("");
    } else if (val === "=") {
      try {
        const sanitized = calcDisplay.replace(/[^0-9+\-*/.]/g, "");
        if (!sanitized) return;
        const evalFn = new Function(`return ${sanitized}`);
        const res = evalFn();
        setCalcResult(String(res));
      } catch (e) {
        setCalcResult("Error");
      }
    } else {
      setCalcDisplay(prev => prev + val);
    }
  };

  // New product item form states
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [prodName, setProdName] = useState<string>("");
  const [prodCompany, setProdCompany] = useState<string>("");
  const [prodPrice, setProdPrice] = useState<number>(100);
  const [prodCategory, setProdCategory] = useState<any>("কীটনাশক");
  const [prodImage, setProdImage] = useState<string>("🌱");
  const [prodUsage, setProdUsage] = useState<string>("");
  const [prodDosage, setProdDosage] = useState<string>("");
  const [prodCrops, setProdCrops] = useState<string>("");
  const [prodControl, setProdControl] = useState<string>("");
  const [prodWarnings, setProdWarnings] = useState<string>("");
  const [prodStock, setProdStock] = useState<any>("available");
  const [prodIsPopular, setProdIsPopular] = useState<boolean>(false);
  const [formLoading, setFormLoading] = useState<boolean>(false);

  // Price manipulator state
  const [priceEditingId, setPriceEditingId] = useState<string | null>(null);
  const [priceEditingVal, setPriceEditingVal] = useState<number>(0);

  // Message reply states
  const [replyMsgId, setReplyMsgId] = useState<string | null>(null);
  const [replyBody, setReplyBody] = useState<string>("");

  // Store settings control state
  const [storeName, setStoreName] = useState<string>("ইয়াছিন ক্রপ কেয়ার");
  const [heroTitle, setHeroTitle] = useState<string>("আপনার ফসলের সঠিক সমাধান ও নির্ভরযোগ্য সেবা");
  const [heroSubtitle, setHeroSubtitle] = useState<string>("আধুনিক কৃষি প্রযুক্তির সাথে ইয়াছিন ক্রপ কেয়ার - আমরা আছি সবসময় কৃষকের হাসির পাশে।");
  const [noticeText, setNoticeText] = useState<string>("🚚 আমাদের যেকোনো ওষুধ দেশজুড়ে ক্যাশ অন ডেলিভারিতে হোম ডেলিভারি দেওয়া হয়!");
  const [storePhone, setStorePhone] = useState<string>("01300721047");
  const [storeWhatsapp, setStoreWhatsapp] = useState<string>("01300721047");
  const [storeFB, setStoreFB] = useState<string>("https://www.facebook.com/share/1H3bSztxkd/");
  const [storeAddress, setStoreAddress] = useState<string>("গাইবান্ধা, বাংলাদেশ");
  const [deliveryCharge, setDeliveryCharge] = useState<number>(0);

  // Get settings on initial admin load
  useEffect(() => {
    async function loadSettings() {
      try {
        const res = await fetch("/api/settings");
        if (res.ok) {
          const data = await res.json();
          setStoreName(data.siteName || "ইয়াছিন ক্রপ কেয়ার");
          setHeroTitle(data.heroTitle || "আপনার ফসলের সঠিক সমাধান ও নির্ভরযোগ্য সেবা");
          setHeroSubtitle(data.heroSubtitle || "আধুনিক কৃষি প্রযুক্তির সাথে ইয়াছিন ক্রপ কেয়ার - আমরা আছি সবসময় কৃষকের হাসির পাশে।");
          setNoticeText(data.noticeText || "🚚 আমাদের যেকোনো ওষুধ দেশজুড়ে ক্যাশ অন ডেলিভারিতে হোম ডেলিভারি দেওয়া হয়!");
          setStorePhone(data.phone || data.storePhone || "01300721047");
          setStoreWhatsapp(data.whatsapp || data.storeWhatsapp || "01300721047");
          setStoreFB(data.facebook || data.storeFB || "https://www.facebook.com/share/1H3bSztxkd/");
          setStoreAddress(data.address || data.storeAddress || "গাইবান্ধা, বাংলাদেশ");
          setDeliveryCharge(typeof data.deliveryCharge !== "undefined" ? Number(data.deliveryCharge) : 0);
        }
      } catch (err) {
        console.error(err);
      }
    }
    loadSettings();
  }, []);

  // Total earnings count calculator
  const totalSalesRevenue = orders
    .filter((o) => o.status === "delivered" || o.status === "processing")
    .reduce((acc, o) => acc + o.totalAmount, 0);

  // Add or modify a product item inside db
  async function handleProductSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!prodName.trim() || !prodCompany.trim()) {
      alert("নাম ও কোম্পানি অবশ্যই পূরণ করতে হবে।");
      return;
    }

    setFormLoading(true);
    const payload = {
      name: prodName,
      companyName: prodCompany,
      price: Number(prodPrice),
      category: prodCategory,
      image: prodImage,
      usageInstructions: prodUsage,
      dosageAmount: prodDosage,
      targetCrop: prodCrops,
      diseaseControl: prodControl,
      sideEffectsWarning: prodWarnings,
      stockStatus: prodStock,
      isPopular: prodIsPopular
    };

    try {
      let res;
      if (editingProduct) {
        // PUT edit product
        res = await fetch(`/api/products/${editingProduct.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      } else {
        // POST create new product
        res = await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      }

      if (res.ok) {
        onProductUpdated();
        clearProductForm();
        alert("পণ্য তালিকা সফলভাবে আপডেট করা হয়েছে!");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setFormLoading(false);
    }
  }

  function handleEditProductClick(p: Product) {
    setEditingProduct(p);
    setProdName(p.name);
    setProdCompany(p.companyName);
    setProdPrice(p.price);
    setProdCategory(p.category);
    setProdImage(p.image);
    setProdUsage(p.usageInstructions || "");
    setProdDosage(p.dosageAmount || "");
    setProdCrops(p.targetCrop || "");
    setProdControl(p.diseaseControl || "");
    setProdWarnings(p.sideEffectsWarning || "");
    setProdStock(p.stockStatus);
    setProdIsPopular(!!p.isPopular);
  }

  function clearProductForm() {
    setEditingProduct(null);
    setProdName("");
    setProdCompany("");
    setProdPrice(100);
    setProdCategory("কীটনাশক");
    setProdImage("🌱");
    setProdUsage("");
    setProdDosage("");
    setProdCrops("");
    setProdControl("");
    setProdWarnings("");
    setProdStock("available");
    setProdIsPopular(false);
  }

  // Delete product from catalog
  async function handleDeleteProduct(id: string) {
    if (!confirm("আপনি কি নিশ্চিতভাবে এই কৃষি ওষুধটি ডিলিট করতে চান?")) return;
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (res.ok) {
        onProductUpdated();
        alert("প্রোডাক্ট ডিলিট করা হয়েছে।");
      }
    } catch (err) {
      console.error(err);
    }
  }

  // Edit order status
  async function handleUpdateOrderStatus(orderId: string, nextStatus: string) {
    try {
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus })
      });
      if (res.ok) {
        onRefreshOrders();
      }
    } catch (err) {
      console.error(err);
    }
  }

  // Delete order
  async function handleDeleteOrder(orderId: string) {
    if (!confirm("আপনি কি নিশ্চিতভাবে এই অর্ডারটি ডিলিট করতে চান?")) return;
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "DELETE"
      });
      if (res.ok) {
        onRefreshOrders();
        alert("অর্ডারটি সফলভাবে ডিলিট করা হয়েছে।");
      }
    } catch (err) {
      console.error(err);
    }
  }

  // Save grain custom crop market price index
  async function handleSavePrice(id: string) {
    try {
      const res = await fetch(`/api/market-prices/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ price: priceEditingVal })
      });
      if (res.ok) {
        setPriceEditingId(null);
        onRefreshPrices();
      }
    } catch (err) {
      console.error(err);
    }
  }

  // Submit doctor diagnostic message reply back to customer
  async function handleSendReply(e: React.FormEvent) {
    e.preventDefault();
    if (!replyMsgId || !replyBody.trim()) return;
    try {
      const res = await fetch(`/api/messages/${replyMsgId}/reply`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ replyText: replyBody })
      });

      if (res.ok) {
        setReplyMsgId(null);
        setReplyBody("");
        onRefreshMessages();
        alert("চাষীকে সফলভাবে এআই বিজ্ঞ পরামর্শ পাঠানো হয়েছে!");
      }
    } catch (err) {
      console.error(err);
    }
  }

  // Save Super Admin portal details
  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    if (role !== "admin") {
      alert("দুঃখিত! ম্যানেজার অ্যাকাউন্ট দ্বারা সেটিংস পরিবর্তন অনুমোদিত নয়।");
      return;
    }

    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          siteName: storeName,
          heroTitle: heroTitle,
          heroSubtitle: heroSubtitle,
          noticeText: noticeText,
          phone: storePhone,
          whatsapp: storeWhatsapp,
          facebook: storeFB,
          address: storeAddress,
          deliveryCharge: Number(deliveryCharge)
        })
      });

      if (res.ok) {
        alert("গ্লোবাল ওয়েবসাইট ও যোগাযোগের সেটিংস পরিবর্তন সফল হয়েছে!");
        if (onSettingsUpdated) {
          onSettingsUpdated();
        }
      }
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Left Menu Sidebar Selector */}
      <div className="lg:col-span-3 bg-white rounded-3xl p-5 border border-emerald-100/60 shadow-sm space-y-2">
        <div className="p-3 bg-emerald-50 rounded-2xl flex items-center space-x-2.5 mb-4 border border-emerald-100">
          <ShieldCheck className="w-5 h-5 text-emerald-800 flex-shrink-0 animate-pulse" />
          <div>
            <span className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider block">সহযোগিতা অ্যাকাউন্ট</span>
            <span className="text-sm font-black text-emerald-950 block">👨💼 {role === "admin" ? "সুপার এডমিন" : "ম্যানেজার"}</span>
          </div>
        </div>

        {/* Action tabs list */}
        <button
          onClick={() => setActiveSubTab("dashboard")}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
            activeSubTab === "dashboard" ? "bg-emerald-800 text-white shadow-md font-extrabold" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          }`}
        >
          <LayoutDashboard className="w-4 h-4" />
          <span>ড্যাশবোর্ড এনালাইটিক্স</span>
        </button>

        <button
          onClick={() => setActiveSubTab("products")}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
            activeSubTab === "products" ? "bg-emerald-800 text-white shadow-md font-extrabold" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          }`}
        >
          <Sprout className="w-4 h-4" />
          <span>ওষুধ ও সার তালিকা</span>
        </button>

        <button
          onClick={() => setActiveSubTab("orders")}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
            activeSubTab === "orders" ? "bg-emerald-800 text-white shadow-md font-extrabold" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          }`}
        >
          <ShoppingCart className="w-4 h-4" />
          <span>অর্ডার ট্র্যাকিং ({orders.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab("messages")}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
            activeSubTab === "messages" ? "bg-emerald-800 text-white shadow-md font-extrabold" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>গ্রাহক বার্তা বক্স ({messages.filter((m) => !m.isReplied).length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab("accounting")}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
            activeSubTab === "accounting" ? "bg-emerald-800 text-white shadow-md font-extrabold" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          }`}
        >
          <Calculator className="w-4 h-4" />
          <span>হিসাব-নিকাশ ও ক্যালকুলেটর</span>
        </button>

        {role === "admin" && (
          <button
            onClick={() => setActiveSubTab("settings")}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
              activeSubTab === "settings" ? "bg-emerald-800 text-white shadow-md font-extrabold" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>গ্লোবাল ওয়েবসাইট সেটিংস</span>
          </button>
        )}
      </div>

      {/* Right Details Panel display */}
      <div className="lg:col-span-9 bg-white rounded-3xl p-6 sm:p-8 border border-emerald-100 shadow-sm">
        
        {/* SUBTAB CONTENT: Dashboard Summary */}
        {activeSubTab === "dashboard" && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-950">ব্যবসায়িক ড্যাশবোর্ড ও শস্য কেয়ার পর্যবেক্ষণ</h2>
            
            {/* Stats Metrics row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-emerald-50 border border-emerald-100/80 p-5 rounded-2xl">
                <span className="text-[10px] text-emerald-800 font-bold uppercase tracking-wider block">মোট অর্জিত রাজস্ব</span>
                <p className="text-xl sm:text-2xl font-black text-emerald-950 font-mono tracking-tight mt-1">৳{totalSalesRevenue}</p>
              </div>

              <div className="bg-amber-50 border border-amber-100/80 p-5 rounded-2xl">
                <span className="text-[10px] text-amber-800 font-bold uppercase tracking-wider block">মোট রিসিভড অর্ডার</span>
                <p className="text-xl sm:text-2xl font-black text-gray-950 font-mono tracking-tight mt-1">{orders.length}টি</p>
              </div>

              <div className="bg-teal-50 border border-teal-100/80 p-5 rounded-2xl">
                <span className="text-[10px] text-teal-800 font-bold uppercase tracking-wider block">মোট পণ্য তালিকা</span>
                <p className="text-xl sm:text-2xl font-black text-gray-950 font-mono tracking-tight mt-1">{products.length}টি</p>
              </div>

              <div className="bg-red-50 border border-red-100/80 p-5 rounded-2xl">
                <span className="text-[10px] text-red-800 font-bold uppercase tracking-wider block">উত্তরহীন গ্রাহক বার্তা</span>
                <p className="text-xl sm:text-2xl font-black text-red-950 font-mono tracking-tight mt-1">
                  {messages.filter((m) => !m.isReplied).length}টি
                </p>
              </div>
            </div>

            {/* Recent Orders Overview table */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-gray-500">সাম্প্রতিক গ্রাহক বুকিং ও অর্ডারসমূহ:</h3>
              <div className="overflow-x-auto border border-gray-100 rounded-2xl">
                <table className="w-full text-left text-xs bg-white">
                  <thead className="bg-gray-50 border-b border-gray-100 text-gray-500">
                    <tr>
                      <th className="p-3">ট্র্যাকিং আইডি</th>
                      <th className="p-3">ক্রেতা</th>
                      <th className="p-3">মোবাইল</th>
                      <th className="p-3">মোট দাম</th>
                      <th className="p-3">স্ট্যাটাস</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-55">
                    {orders.slice(0, 5).map((o) => (
                      <tr key={o.id} className="hover:bg-gray-50/50">
                        <td className="p-3 font-bold font-mono text-emerald-800">{o.trackingId}</td>
                        <td className="p-3 font-semibold text-gray-800">{o.customerName}</td>
                        <td className="p-3 font-mono">{o.phone}</td>
                        <td className="p-3 font-black text-emerald-800 font-mono">৳{o.totalAmount}</td>
                        <td className="p-3">
                          <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            o.status === "delivered" ? "bg-emerald-50 text-emerald-700" : o.status === "pending" ? "bg-amber-50 text-amber-700" : "bg-teal-50 text-teal-700"
                          }`}>
                            {o.status === "pending" ? "অপেক্ষমান" : o.status === "processing" ? "প্রসেসিং" : "ডেলিভারি সম্পন্ন"}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {orders.length === 0 && (
                      <tr>
                        <td colSpan={5} className="p-4 text-center text-gray-400">কোনো অর্ডার এখনো পাওয়া যায়নি।</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* SUBTAB CONTENT: Products Management */}
        {activeSubTab === "products" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-950">ওষুধ ও সার পণ্য তালিকা যোগ/পরিবর্তন করুন</h2>
              <button
                onClick={clearProductForm}
                className="text-xs bg-gray-50 text-slate-700 hover:bg-slate-100 px-3 py-1.5 rounded-xl border border-gray-200 transition-all font-semibold"
              >
                নতুন প্রোডাক্ট ফরম
              </button>
            </div>

            {/* Add / Edit Form */}
            <form onSubmit={handleProductSubmit} className="bg-gray-50 p-5 rounded-3xl border border-gray-100 space-y-4">
              <h3 className="text-xs font-bold text-emerald-800 uppercase">
                {editingProduct ? `🔔 এডিট প্রোডাক্ট: ${editingProduct.name}` : "🌱 নতুন কৃষি ওষুধ যোগ ফরম"}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="text-[10px] text-gray-500 font-bold block mb-0.5">ওষুধের নাম (বাংলায়)</label>
                  <input
                    type="text"
                    required
                    value={prodName}
                    onChange={(e) => setProdName(e.target.value)}
                    placeholder="উদা: সোবিয়ন লিকুইড"
                    className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2 px-3 focus:outline-none text-xs"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-gray-500 font-bold block mb-0.5">উৎপাদনকারী কোম্পানির নাম</label>
                  <input
                    type="text"
                    required
                    value={prodCompany}
                    onChange={(e) => setProdCompany(e.target.value)}
                    placeholder="উদা: Syngenta Bangladesh"
                    className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2 px-3 focus:outline-none text-xs"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-gray-500 font-bold block mb-0.5">মূল্য (টাকা)</label>
                  <input
                    type="number"
                    required
                    value={prodPrice}
                    onChange={(e) => setProdPrice(Number(e.target.value))}
                    placeholder="টাকা"
                    className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2 px-3 focus:outline-none text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div>
                  <label className="text-[10px] text-gray-500 font-bold block mb-0.5">ক্যাটাগরি</label>
                  <select
                    value={prodCategory}
                    onChange={(e) => setProdCategory(e.target.value)}
                    className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2 px-2 focus:outline-none text-xs"
                  >
                    <option value="কীটনাশক">কীটনাশক (Pesticides)</option>
                    <option value="ছত্রাকনাশক">ছত্রাকনাশক (Fungicides)</option>
                    <option value="সার">সার (Fertilizers)</option>
                    <option value="আগাছানাশক">আগাছানাশক (Herbicides)</option>
                    <option value="বীজ">বীজ (Seeds)</option>
                    <option value="গ্রোথ বুস্টার">গ্রোথ বুস্টার (Growth Booster)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-gray-500 font-bold block mb-0.5">পণ্য ছবি (লিঙ্ক, ইমোজি বা ছবি ফাইল)</label>
                  <div className="space-y-1.5">
                    <input
                      type="text"
                      required
                      value={prodImage}
                      onChange={(e) => setProdImage(e.target.value)}
                      placeholder="উদা: 🌱 বা https://... "
                      className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2 px-3 focus:outline-none text-[11px]"
                    />
                    
                    {/* Direct phone/PC image file uploader */}
                    <div className="relative">
                      <label className="flex items-center justify-center space-x-1.5 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-[10px] font-black rounded-xl border border-emerald-250 cursor-pointer transition-all shadow-sm">
                        <span>📷 গ্যালারি বা ক্যামেরা থেকে ছবি নিন</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              if (file.size > 3 * 1024 * 1024) {
                                alert("ছবি অনেক বড়! দয়া করে ৩ এমবির থেকে ছোট ছবি আপলোড করুন।");
                                return;
                              }
                              const reader = new FileReader();
                              reader.onload = (event) => {
                                if (event.target?.result) {
                                  setProdImage(event.target.result as string);
                                }
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                        />
                      </label>
                    </div>

                    <div className="flex gap-1 mt-1 flex-wrap">
                      {["🌱", "🐛", "🍄", "🌾", "🥜", "🧪"].map((emo) => (
                        <button
                          type="button"
                          key={emo}
                          onClick={() => setProdImage(emo)}
                          className={`text-xs px-1.5 py-0.5 rounded border ${prodImage === emo ? "bg-emerald-50 border-emerald-500 text-emerald-900 font-bold" : "bg-white border-gray-200 hover:bg-gray-50"}`}
                        >
                          {emo}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="text-[10px] text-gray-500 font-bold block mb-0.5">সহায়ক ফসল</label>
                  <input
                    type="text"
                    value={prodCrops}
                    onChange={(e) => setProdCrops(e.target.value)}
                    placeholder="উদা: আলু, ধানি জমি"
                    className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2 px-3 focus:outline-none text-xs"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-gray-500 font-bold block mb-0.5">স্টক স্ট্যাটাস</label>
                  <select
                    value={prodStock}
                    onChange={(e) => setProdStock(e.target.value)}
                    className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2 px-2 focus:outline-none text-xs"
                  >
                    <option value="available">available (স্টকে আছে)</option>
                    <option value="low">low (সীমিত স্টক)</option>
                    <option value="out">out (স্টক শেষ)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-gray-500 font-bold block mb-0.5">ব্যবহার মাত্রা ও ডোজ (Bengali)</label>
                  <input
                    type="text"
                    value={prodDosage}
                    onChange={(e) => setProdDosage(e.target.value)}
                    placeholder="উদা: ২ মিলি প্রতি লিটার পানিতে"
                    className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2 px-3 focus:outline-none text-xs"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-gray-500 font-bold block mb-0.5">কোন রোগবালাই দমন করে</label>
                  <input
                    type="text"
                    value={prodControl}
                    onChange={(e) => setProdControl(e.target.value)}
                    placeholder="উদা: আলুর লেট ব্লাইট প্রতিরোধ"
                    className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2 px-3 focus:outline-none text-xs"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2 bg-white border border-gray-200 rounded-xl py-3 px-4 w-full sm:w-auto">
                <input
                  type="checkbox"
                  id="prodIsPopular"
                  checked={prodIsPopular}
                  onChange={(e) => setProdIsPopular(e.target.checked)}
                  className="w-4 h-4 rounded text-emerald-850 border-gray-300 focus:ring-emerald-500 cursor-pointer"
                />
                <label htmlFor="prodIsPopular" className="text-xs text-gray-700 font-extrabold cursor-pointer flex items-center space-x-1.5">
                  <span className="text-amber-500">🔥</span>
                  <span>আমাদের জনপ্রিয় ওষুধসমূহ তালিকায় প্রদর্শন করুন (Make Popular Item)</span>
                </label>
              </div>

              <div>
                <label className="text-[10px] text-gray-500 font-bold block mb-0.5">ব্যবহারের সঠিক নিয়ম ও গাইডলাইন (Bengali)</label>
                <textarea
                  value={prodUsage}
                  onChange={(e) => setProdUsage(e.target.value)}
                  rows={2}
                  placeholder="বিস্তারিত প্রয়োগের চমৎকার নিয়ম কৃষকদের জন্য লিখুন..."
                  className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2 px-3 focus:outline-none text-xs"
                />
              </div>

              <div>
                <label className="text-[10px] text-gray-500 font-bold block mb-0.5">ব্যবহারকালীন পার্শ্বপ্রতিক্রিয়া এবং সতর্ক সংকেত</label>
                <input
                  type="text"
                  value={prodWarnings}
                  onChange={(e) => setProdWarnings(e.target.value)}
                  placeholder="উদা: মুখ ঢেকে স্প্রে করবেন। রৌদ্রজ্জ্বল দিনে দুপুরে স্প্রে না করা ভালো।"
                  className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2 px-3 focus:outline-none text-xs"
                />
              </div>

              <div className="flex justify-end space-x-2">
                {editingProduct && (
                  <button
                    type="button"
                    onClick={clearProductForm}
                    className="px-4 py-2 bg-gray-200 text-gray-800 rounded-xl text-xs font-semibold cursor-pointer"
                  >
                    বাতিল
                  </button>
                )}
                <button
                  type="submit"
                  disabled={formLoading}
                  className="px-5 py-2 bg-emerald-800 text-white rounded-xl text-xs font-bold shadow hover:bg-emerald-700 transition-colors cursor-pointer"
                >
                  {formLoading ? "লোড হচ্ছে..." : editingProduct ? "প্রোডাক্ট সংরক্ষণ করুন" : "নতুন প্রোডাক্ট যোগ করুন"}
                </button>
              </div>
            </form>

            {/* Products List Database display */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-gray-500">বর্তমান লাইভ ক্যাটালগ পণ্যসমূহ ({products.length}টি)</h3>
              <div className="overflow-x-auto border border-gray-100 rounded-2xl">
                <table className="w-full text-left text-xs bg-white">
                  <thead className="bg-gray-50 border-b border-gray-100 text-gray-500">
                    <tr>
                      <th className="p-3">নাম</th>
                      <th className="p-3">কোম্পানি</th>
                      <th className="p-3">শ্রেণী</th>
                      <th className="p-3">দাম</th>
                      <th className="p-3">স্টক</th>
                      <th className="p-3">অ্যাকশন</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-55">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-gray-50/40">
                        <td className="p-3 font-bold text-gray-900">
                          <div className="flex flex-col sm:flex-row sm:items-center gap-1">
                            <span>{p.name}</span>
                            {p.isPopular && (
                              <span className="bg-amber-100 text-amber-800 text-[9px] font-extrabold px-1.5 py-0.5 rounded border border-amber-200 w-max inline-block">
                                🔥 জনপ্রিয় ওষুধ
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="p-3 font-semibold text-gray-500">{p.companyName}</td>
                        <td className="p-3 text-emerald-800">{p.category}</td>
                        <td className="p-3 font-black text-emerald-900 font-mono">৳{p.price}</td>
                        <td className="p-3 uppercase font-semibold text-[10px]">{p.stockStatus}</td>
                        <td className="p-3 flex items-center space-x-2">
                          <button
                            onClick={() => handleEditProductClick(p)}
                            className="p-1 px-2.5 bg-sky-50 text-sky-700 border border-sky-100 hover:bg-sky-100 rounded-lg transition-colors flex items-center space-x-1"
                          >
                            <Edit2 className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id)}
                            className="p-1 px-2.5 bg-red-50 text-red-700 border border-red-100 hover:bg-red-100 rounded-lg transition-colors flex items-center space-x-1"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* SUBTAB CONTENT: Order Tracking Manager */}
        {activeSubTab === "orders" && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-950">গ্রাহকদের ক্যাশ অন ডেলিভারি (COD) অর্ডার ট্র্যাকিং</h2>

            <div className="space-y-4">
              {orders.map((o) => (
                <div key={o.id} className="bg-gray-50 border border-gray-150 p-5 rounded-2xl relative">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-200/50 pb-3 mb-3 gap-2">
                    <div>
                      <div className="text-sm font-extrabold text-emerald-800 font-mono tracking-wider uppercase">
                        অর্ডার ট্র্যাকিং আইডি: {o.trackingId}
                      </div>
                      <p className="text-[10px] text-gray-400">তারিখ: {o.orderDate} | মেথড: {o.paymentMethod.toUpperCase()}</p>
                    </div>

                    {/* Change order status options */}
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-gray-500">স্ট্যাটাস পরিবর্তন:</span>
                      <select
                        value={o.status}
                        onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value)}
                        className="bg-white border border-gray-200 rounded-lg py-1 px-2.5 text-xs text-gray-700 font-bold focus:outline-none"
                      >
                        <option value="pending">pending (অপেক্ষমান)</option>
                        <option value="processing">processing (প্রসেসিং)</option>
                        <option value="delivered">delivered (ডেলিভারি সম্পূর্ণ)</option>
                        <option value="cancelled">cancelled (বাতিলকৃত)</option>
                      </select>
                      <button
                        onClick={() => handleDeleteOrder(o.id)}
                        className="p-1 px-2 bg-red-50 text-red-700 hover:bg-red-105 border border-red-100 rounded-lg transition-colors"
                        title="অর্ডার ডিলিট করুন"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Customer and address details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1">
                      <p className="font-semibold text-gray-500">অর্ডারকারীর বিস্তারিত বিবরণ:</p>
                      <p className="font-bold text-gray-950 text-sm">নাম: {o.customerName}</p>
                      <p className="text-gray-800">যোগাযোগ নম্বর: <strong className="font-mono">{o.phone}</strong></p>
                      <p className="text-gray-600">ডেলিভারি গন্তব্য: {o.address}</p>
                      {o.note && <p className="text-amber-700 italic bg-amber-50 p-2 rounded-lg mt-1 border border-amber-100">বিশেষ অনুরোধ নোট: {o.note}</p>}
                    </div>

                    <div className="space-y-2 bg-white border border-gray-100 p-4 rounded-xl">
                      <p className="font-semibold text-gray-500">অনুরোধকৃত কৃষি প্রোডাক্টস তালিকা:</p>
                      <div className="space-y-1">
                        {o.items?.map((item: any, id: number) => (
                          <div key={id} className="flex justify-between font-semibold">
                            <span className="text-gray-800 text-xs">{item.productName} (x{item.quantity}টি)</span>
                            <span className="font-mono text-emerald-800">৳{item.price * item.quantity}</span>
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-gray-100 pt-2 flex justify-between font-black text-emerald-950 text-sm">
                        <span>মোট বিল পরিশোধযোগ্য:</span>
                        <span className="font-mono text-emerald-800 text-base">৳{o.totalAmount}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {orders.length === 0 && (
                <p className="text-center text-gray-400 py-8">কোনো চলমান অর্ডার নেই।</p>
              )}
            </div>
          </div>
        )}

        {/* SUBTAB CONTENT: Client Inbox log and replies */}
        {activeSubTab === "messages" && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-950">গ্রাহকদের ফসল সমস্যা বার্তা বক্স</h2>

            <div className="space-y-4">
              {messages.map((m) => (
                <div key={m.id} className="bg-gray-55/60 border border-gray-150 p-4 sm:p-5 rounded-2xl space-y-3 relative">
                  
                  {/* Replied status indicator */}
                  <span className={`absolute top-4 right-4 text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                    m.isReplied ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600 animate-pulse"
                  }`}>
                    {m.isReplied ? "উত্তর দেওয়া হয়েছে" : "উত্তর প্রয়োজন"}
                  </span>

                  <div className="space-y-1">
                    <span className="text-[10px] text-gray-400 font-bold uppercase">তারিখ: {new Date(m.date).toLocaleString("bn-BD")}</span>
                    <h3 className="text-sm font-bold text-gray-900">অনুসন্ধানকারী: {m.name} | মোবাইল: <strong className="font-mono">{m.phone}</strong></h3>
                    <p className="text-xs font-semibold text-emerald-850">বিষয়: {m.subject}</p>
                  </div>

                  {/* Message body */}
                  <div className="bg-white p-3 rounded-xl border border-gray-100 text-xs sm:text-sm text-gray-700 leading-relaxed">
                    {m.message}
                  </div>

                  {/* Active reply show */}
                  {m.isReplied && m.replyText && (
                    <div className="bg-emerald-900/10 border border-emerald-800/10 p-3 rounded-xl text-xs text-emerald-950 space-y-1">
                      <span className="block font-bold">🤝 ইয়াছিন ক্রপ কেয়ার এআই/মেডিকেল টিমের পরামর্শ:</span>
                      <p className="leading-relaxed whitespace-pre-line">{m.replyText}</p>
                    </div>
                  )}

                  {/* Form to submit reply */}
                  {!m.isReplied && (
                    <div>
                      {replyMsgId === m.id ? (
                        <form onSubmit={handleSendReply} className="space-y-2 mt-2">
                          <textarea
                            required
                            rows={3}
                            value={replyBody}
                            onChange={(e) => setReplyBody(e.target.value)}
                            placeholder="চাষীর ফসলের রোগবালাই নিরাময়ে উপযুক্ত ওষুধ মাত্রা সহ বিস্তারিত টাইপ করুন..."
                            className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl p-3 focus:outline-none text-xs"
                          />
                          <div className="flex items-center space-x-2">
                            <button
                              type="submit"
                              className="px-3 py-1.5 bg-emerald-800 text-white rounded-lg text-xs font-bold shadow hover:bg-emerald-700 cursor-pointer"
                            >
                              পরামর্শ পাঠান
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setReplyMsgId(null);
                                setReplyBody("");
                              }}
                              className="px-3 py-1.5 bg-gray-200 text-gray-800 rounded-lg text-xs font-semibold cursor-pointer"
                            >
                              বাতিল
                            </button>
                          </div>
                        </form>
                      ) : (
                        <button
                          onClick={() => {
                            setReplyMsgId(m.id);
                            setReplyBody(`প্রিয় ${m.name} ভাই, আসসালামু আলাইকুম। আপনার ফসলের এই রোগটির সঠিক প্রতিকার হলো: `);
                          }}
                          className="px-3.5 py-1.5 bg-emerald-800/10 text-emerald-800 font-bold rounded-lg hover:bg-emerald-800 hover:text-white transition-all text-xs"
                        >
                          কৃষিবিদ উত্তর দিন
                        </button>
                      )}
                    </div>
                  )}

                </div>
              ))}

              {messages.length === 0 && (
                <p className="text-center text-gray-400 py-8">কোনো গ্রাহক বার্তা নেই।</p>
              )}
            </div>
          </div>
        )}

        {/* SUBTAB CONTENT: Accounting ledger, Cashbook, and specialized farm calculators */}
        {activeSubTab === "accounting" && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-950">হিসাব-নিকাশ খাতা ও কৃষি ক্যালকুলেটর প্যানেল</h2>
            <p className="text-xs text-gray-500">আপনার ব্যবসা প্রতিষ্ঠানে সার, বীজ ও ওষুধের বেচাকেনা হিসাব, ট্র্যাকিং এবং লাভ-ক্ষতির খাতা পরিচালনা করুন এখান থেকে।</p>

            {/* Financial Overview Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl">
                <span className="text-[10px] text-emerald-800 font-bold block">অর্ডারের মোট বুকিং</span>
                <p className="text-lg font-black text-emerald-950 font-mono tracking-tight mt-1">
                  ৳{orders.reduce((sum, o) => sum + o.totalAmount, 0)}
                </p>
                <span className="text-[9px] text-emerald-700 block mt-0.5 font-semibold">({orders.length}টি সফল অর্ডার)</span>
              </div>

              <div className="bg-amber-50 border border-amber-100 p-4 rounded-2xl">
                <span className="text-[10px] text-amber-800 font-bold block">ডেলিভারি রাজস্ব (পরিশোধিত)</span>
                <p className="text-lg font-black text-amber-950 font-mono tracking-tight mt-1">
                  ৳{orders.filter(o => o.status === "delivered").reduce((sum, o) => sum + o.totalAmount, 0)}
                </p>
                <span className="text-[9px] text-amber-700 block mt-0.5 font-semibold">({orders.filter(o => o.status === "delivered").length}টি ডেলিভারড)</span>
              </div>

              <div className="bg-red-50 border border-red-100 p-4 rounded-2xl">
                <span className="text-[10px] text-red-800 font-bold block">মোট অন-রেকর্ড খরচ (Ledger)</span>
                <p className="text-lg font-black text-red-950 font-mono tracking-tight mt-1">
                  ৳{ledgerRecords.filter(r => r.type === "expense").reduce((sum, r) => sum + r.amount, 0)}
                </p>
                <span className="text-[9px] text-red-700 block mt-0.5">সব ধরনের রানিং আউটপুট খরচ</span>
              </div>

              <div className="bg-teal-50 border border-teal-100 p-4 rounded-2xl">
                <span className="text-[10px] text-teal-800 font-bold block">বিশুদ্ধ লাভ (Net Business Income)</span>
                {(() => {
                  const deliveredRevenue = orders.filter(o => o.status === "delivered").reduce((sum, o) => sum + o.totalAmount, 0);
                  const extraIncome = ledgerRecords.filter(r => r.type === "income").reduce((sum, r) => sum + r.amount, 0);
                  const expenses = ledgerRecords.filter(r => r.type === "expense").reduce((sum, r) => sum + r.amount, 0);
                  const netProfit = (deliveredRevenue + extraIncome) - expenses;
                  return (
                    <>
                      <p className={`text-lg font-black font-mono tracking-tight mt-1 ${netProfit >= 0 ? "text-emerald-950" : "text-rose-900"}`}>
                        ৳{netProfit}
                      </p>
                      <span className="text-[9px] text-teal-700 block mt-0.5">মার্জিন হিসাব ও নগদ আয় সমন্বিত</span>
                    </>
                  );
                })()}
              </div>
            </div>

            {/* Cashbook Ledger and Ledger logger Form */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Add Ledger Form */}
              <div className="lg:col-span-4 bg-gray-50 border border-gray-100 rounded-3xl p-5 space-y-4">
                <h3 className="text-sm font-extrabold text-gray-800 flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-emerald-800" />
                  <span>নতুন খরচ/অন্যান্য আয় যোগ খাতা</span>
                </h3>

                <form onSubmit={(e) => {
                  e.preventDefault();
                  if (!ledgerTitle || ledgerAmount <= 0) return;
                  const newRec = {
                    id: "led-" + Date.now(),
                    title: ledgerTitle,
                    amount: ledgerAmount,
                    type: ledgerType,
                    category: ledgerCategory,
                    date: new Date().toISOString().split("T")[0]
                  };
                  setLedgerRecords([newRec, ...ledgerRecords]);
                  setLedgerTitle("");
                  setLedgerAmount(0);
                }} className="space-y-3">
                  <div>
                    <label className="text-[10px] text-gray-400 font-bold block mb-0.5">লেনদেনের সংক্ষিপ্ত বিবরণ</label>
                    <input
                      type="text"
                      required
                      placeholder="যেমন: কীটনাশক পাইকারি ক্রয়, গাড়ি ভাড়া"
                      value={ledgerTitle}
                      onChange={(e) => setLedgerTitle(e.target.value)}
                      className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2 px-3 text-xs focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] text-gray-400 font-bold block mb-0.5">লেনদেনের ধরন</label>
                      <select
                        value={ledgerType}
                        onChange={(e: any) => setLedgerType(e.target.value)}
                        className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-emerald-800"
                      >
                        <option value="expense">খরচ (-) </option>
                        <option value="income">অন্যান্য আয় (+) </option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] text-gray-400 font-bold block mb-0.5">টাকার পরিমাণ (৳)</label>
                      <input
                        type="number"
                        required
                        value={ledgerAmount || ""}
                        onChange={(e) => setLedgerAmount(Number(e.target.value))}
                        className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2 px-3 text-xs focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] text-gray-400 font-bold block mb-0.5">লেনদেনের ক্যাটাগরি</label>
                    <input
                      type="text"
                      required
                      placeholder="যেমন: পরিবহন, দোকান ভাড়া, ওষুধ সরবরাহ"
                      value={ledgerCategory}
                      onChange={(e) => setLedgerCategory(e.target.value)}
                      className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2 px-3 text-xs focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow transition-all cursor-pointer"
                  >
                    লেনদেন ক্যাশ খাতায় তুলুন
                  </button>
                </form>
              </div>

              {/* Ledger list section */}
              <div className="lg:col-span-8 bg-white border border-gray-100 rounded-3xl p-5 space-y-3">
                <h3 className="text-sm font-extrabold text-gray-800 flex items-center justify-between">
                  <span>লেনদেন হিসেব ক্যাশ খাতা (Ledger Logs)</span>
                  <span className="text-xs text-gray-400 font-normal">মোট লেনদেন: {ledgerRecords.length}টি</span>
                </h3>

                <div className="overflow-y-auto max-h-[260px] border border-gray-50 rounded-2xl">
                  <table className="w-full text-left text-xs bg-white">
                    <thead className="bg-gray-50 text-gray-500 border-b border-gray-100">
                      <tr>
                        <th className="p-2.5">তারিখ</th>
                        <th className="p-2.5">বিবরণ</th>
                        <th className="p-2.5">ক্যাটাগরি</th>
                        <th className="p-2.5">পরিমাণ</th>
                        <th className="p-2.5 text-center">মুছুন</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {ledgerRecords.map((r) => (
                        <tr key={r.id} className="hover:bg-gray-50/50">
                          <td className="p-2.5 text-gray-400">{r.date}</td>
                          <td className="p-2.5 font-bold text-gray-800">{r.title}</td>
                          <td className="p-2.5">
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-md text-[10px]">
                              {r.category}
                            </span>
                          </td>
                          <td className={`p-2.5 font-black font-mono ${r.type === "income" ? "text-emerald-800" : "text-rose-800"}`}>
                            {r.type === "income" ? "+" : "-"}৳{r.amount}
                          </td>
                          <td className="p-2.5 text-center">
                            <button
                              onClick={() => {
                                setLedgerRecords(ledgerRecords.filter(item => item.id !== r.id));
                              }}
                              className="text-red-500 hover:text-red-700 p-1 rounded hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5 mx-auto" />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {ledgerRecords.length === 0 && (
                        <tr>
                          <td colSpan={5} className="p-5 text-center text-gray-400">খাতায় কোনো লেনদেন এখনো রেকর্ড করা হয়নি।</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Farm Interactive Calculator Suite */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              {/* Calculator 1: Arithmetic pad */}
              <div className="bg-slate-900 text-slate-100 rounded-3xl p-5 border border-slate-800 shadow-xl flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center space-x-1">
                    <span>📱 দ্রুত ডিজিটাল হিসাবকারী</span>
                  </h4>
                  <div className="bg-slate-950 rounded-2xl p-4 mb-4 text-right">
                    <div className="text-slate-400 text-[10px] h-4 font-mono select-none overflow-x-auto">{calcDisplay || "0"}</div>
                    <div className="text-2xl font-black text-rose-400 h-8 font-mono tracking-tight overflow-x-auto truncate">{calcResult || calcDisplay || "0"}</div>
                  </div>
                  <div className="grid grid-cols-4 gap-2 text-xs sm:text-sm font-bold font-mono">
                    {["7", "8", "9", "/"].map(v => (
                      <button key={v} type="button" onClick={() => handleCalcClick(v)} className="bg-slate-800 hover:bg-slate-700 rounded-xl py-2.5 text-center cursor-pointer">{v}</button>
                    ))}
                    {["4", "5", "6", "*"].map(v => (
                      <button key={v} type="button" onClick={() => handleCalcClick(v)} className="bg-slate-800 hover:bg-slate-700 rounded-xl py-2.5 text-center cursor-pointer">{v}</button>
                    ))}
                    {["1", "2", "3", "-"].map(v => (
                      <button key={v} type="button" onClick={() => handleCalcClick(v)} className="bg-slate-800 hover:bg-slate-700 rounded-xl py-2.5 text-center cursor-pointer">{v}</button>
                    ))}
                    {["0", ".", "C", "+"].map(v => (
                      <button key={v} type="button" onClick={() => handleCalcClick(v)} className={`rounded-xl py-2.5 text-center cursor-pointer ${v === "C" ? "bg-amber-600 hover:bg-amber-500 text-white" : "bg-slate-800 hover:bg-slate-700"}`}>{v}</button>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCalcClick("=")}
                  className="w-full mt-2.5 py-3 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer"
                >
                  সমান (=) হিসাব ফল প্রকাশ করুন
                </button>
              </div>

              {/* Calculator 2: profit/margin calculator */}
              <div className="bg-emerald-950 text-emerald-100 rounded-3xl p-5 border border-emerald-900/40 shadow-xl flex flex-col justify-between">
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center space-x-1">
                    <span>🌾 ফসল ও ওষুধ বিক্রয় লাভ ও মার্জিন ক্যালকুলেটর</span>
                  </h4>
                  <div>
                    <label className="text-[9px] text-emerald-300 block mb-0.5">ক্রয় মূল্য প্রতি পিস (৳)</label>
                    <input
                      type="number"
                      placeholder="0"
                      value={agriBuyPrice || ""}
                      onChange={(e) => setAgriBuyPrice(Number(e.target.value))}
                      className="w-full bg-emerald-900/60 border border-emerald-800/60 text-white rounded-xl py-1.5 px-3 text-xs focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] text-emerald-300 block mb-0.5">বিক্রয় মূল্য প্রতি পিস (৳)</label>
                    <input
                      type="number"
                      placeholder="0"
                      value={agriSellPrice || ""}
                      onChange={(e) => setAgriSellPrice(Number(e.target.value))}
                      className="w-full bg-emerald-900/60 border border-emerald-800/60 text-white rounded-xl py-1.5 px-3 text-xs focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] text-emerald-300 block mb-0.5">ওষুধ/বস্তার পরিমাণ (Quantity)</label>
                    <input
                      type="number"
                      placeholder="0"
                      value={agriQty || ""}
                      onChange={(e) => setAgriQty(Number(e.target.value))}
                      className="w-full bg-emerald-900/60 border border-emerald-800/60 text-white rounded-xl py-1.5 px-3 text-xs focus:outline-none font-mono"
                    />
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-emerald-900 bg-emerald-950/80 rounded-2xl p-3 text-xs space-y-1 font-mono">
                  <div className="flex justify-between text-emerald-300">
                    <span>মোট খরচ:</span>
                    <span className="font-extrabold text-white">৳{agriBuyPrice * agriQty}</span>
                  </div>
                  <div className="flex justify-between text-emerald-300">
                    <span>মোট বিক্রয়মূল্য:</span>
                    <span className="font-extrabold text-white">৳{agriSellPrice * agriQty}</span>
                  </div>
                  <div className="flex justify-between text-emerald-300 border-t border-emerald-900/80 pt-1">
                    <span>নিট লাভ (Profit):</span>
                    <span className="font-black text-amber-300">৳{(agriSellPrice - agriBuyPrice) * agriQty}</span>
                  </div>
                  <div className="flex justify-between text-emerald-300">
                    <span>লাভের মার্জিন (%):</span>
                    <span className="font-black text-rose-300">
                      {agriSellPrice > 0 ? (((agriSellPrice - agriBuyPrice) / agriSellPrice) * 100).toFixed(1) : 0}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Calculator 3: farmers credit & installments / discount calculator */}
              <div className="bg-teal-950 text-teal-100 rounded-3xl p-5 border border-teal-900/40 shadow-xl flex flex-col justify-between font-sans">
                <div className="space-y-3 font-sans">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-teal-400">
                    🌾 কিস্তি ও ডিসকাউন্ট (Farmer Credit Helper)
                  </h4>
                  
                  {/* Part A: Discount calc */}
                  <div className="p-3 bg-teal-900/40 rounded-2xl space-y-2 border border-teal-900">
                    <span className="text-[10px] font-black text-teal-300 block">১. পারসেন্টেজ ডিসকাউন্ট (% Discount)</span>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[8px] text-teal-300 block mb-0.5">গায়ের দাম (৳)</label>
                        <input
                          type="number"
                          value={discPrice || ""}
                          onChange={(e) => setDiscPrice(Number(e.target.value))}
                          className="w-full bg-teal-900/60 border border-teal-800/60 text-white rounded-xl py-1 px-2 text-xs focus:outline-none font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[8px] text-teal-300 block mb-0.5">छাড়ের হার (%)</label>
                        <input
                          type="number"
                          value={discPercent || ""}
                          onChange={(e) => setDiscPercent(Number(e.target.value))}
                          className="w-full bg-teal-900/60 border border-teal-800/60 text-white rounded-xl py-1 px-2 text-xs focus:outline-none font-mono"
                        />
                      </div>
                    </div>
                    <div className="text-[10px] text-teal-200 block pt-1 font-mono flex justify-between">
                      <span>ছাড়কৃত মূল্য: <strong className="text-white">৳{(discPrice * discPercent) / 100}</strong></span>
                      <span>চূড়ান্ত বিক্রয় হার: <strong className="text-amber-300">৳{discPrice - (discPrice * discPercent) / 100}</strong></span>
                    </div>
                  </div>

                  {/* Part B: Instlment calc */}
                  <div className="p-3 bg-teal-900/40 rounded-2xl space-y-2 border border-teal-900">
                    <span className="text-[10px] font-black text-teal-300 block">২. বাকী বিক্রয় ও কিস্তি হিসাব</span>
                    <div className="grid grid-cols-3 gap-1.5">
                      <div>
                        <label className="text-[8px] text-teal-300 block mb-0.5">বাকি টাকা (৳)</label>
                        <input
                          type="number"
                          value={loanPrincipal || ""}
                          onChange={(e) => setLoanPrincipal(Number(e.target.value))}
                          className="w-full bg-teal-900/60 border border-teal-800/60 text-white rounded-xl py-1 px-1.5 text-[10px] focus:outline-none font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[8px] text-teal-300 block mb-0.5">সার্ভিস ফি/ সুদ (%)</label>
                        <input
                          type="number"
                          value={loanRate || ""}
                          onChange={(e) => setLoanRate(Number(e.target.value))}
                          className="w-full bg-teal-900/60 border border-teal-800/60 text-white rounded-xl py-1 px-1.5 text-[10px] focus:outline-none font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[8px] text-teal-300 block mb-0.5">মেয়াদ (মাস)</label>
                        <input
                          type="number"
                          value={loanMonths || ""}
                          onChange={(e) => setLoanMonths(Number(e.target.value))}
                          className="w-full bg-teal-900/60 border border-teal-800/60 text-white rounded-xl py-1 px-1.5 text-[10px] focus:outline-none font-mono"
                        />
                      </div>
                    </div>
                    {(() => {
                      const totalBill = loanPrincipal + ((loanPrincipal * loanRate) / 100) * loanMonths;
                      const monthlyInstalment = loanMonths > 0 ? totalBill / loanMonths : totalBill;
                      return (
                        <div className="text-[10px] text-teal-200 block pt-1 font-mono space-y-0.5">
                          <div className="flex justify-between">
                            <span>মোট বকেয়া পাওনা:</span>
                            <span className="text-white font-extrabold">৳{totalBill.toFixed(0)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>মাসিক কিস্তির কিস্তিমূল্য:</span>
                            <span className="text-amber-300 font-extrabold">৳{monthlyInstalment.toFixed(0)}/মাস</span>
                          </div>
                        </div>
                      );
                    })()}
                  </div>

                </div>
              </div>

            </div>

          </div>
        )}

        {/* SUBTAB CONTENT: Super Global web custom properties configuration */}
        {activeSubTab === "settings" && role === "admin" && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-950">গ্লোবাল ওয়েবসাইট কাস্টমাইজেশন ও যোগাযোগ সেটিংস প্যানেল</h2>
            <p className="text-xs text-gray-500">
              এখান থেকে আপনার পুরো ওয়েবসাইটের নাম, ব্যানার হেডিং, নোটিশ, ফোন নম্বর, ফেসবুক পেইজ ইত্যাদি কাস্টমাইজ করুন। আপনি যেভাবে সেভ করবেন, সমস্ত গ্রাহক সেইভাবেই দেখতে পাবেন ও অর্ডার করতে পারবে।
            </p>

            <form onSubmit={handleSaveSettings} className="bg-gray-50 p-6 rounded-3xl border border-gray-100 space-y-5">
              
              {/* section 1: Title & notice settings */}
              <div className="space-y-3">
                <span className="text-xs font-bold text-emerald-800 tracking-wider uppercase block">১. ওয়েবসাইটের মূল ব্যানার ও ব্র্যান্ড ইনফো</span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] text-gray-400 font-bold block mb-0.5">প্রতিষ্ঠানের নাম / ওয়েবসাইট টাইটেল</label>
                    <input
                      type="text"
                      required
                      value={storeName}
                      onChange={(e) => setStoreName(e.target.value)}
                      className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2.5 px-3 focus:outline-none text-xs"
                      placeholder="যেমন: ইয়াছিন ক্রপ কেয়ার"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-400 font-bold block mb-0.5">ডেলিভারি চার্জ (টাকায় - ৳)</label>
                    <input
                      type="number"
                      required
                      value={deliveryCharge}
                      onChange={(e) => setDeliveryCharge(Number(e.target.value))}
                      className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2.5 px-3 focus:outline-none text-xs font-mono"
                      placeholder="যেমন: ৬০ বা ১০০"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] text-gray-400 font-bold block mb-0.5">সবুজ রানিং নোটিশ বার টেক্সট</label>
                  <input
                    type="text"
                    required
                    value={noticeText}
                    onChange={(e) => setNoticeText(e.target.value)}
                    className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2.5 px-3 focus:outline-none text-xs"
                    placeholder="যেমন: 🚚 আমাদের যেকোনো ওষুধ দেশজুড়ে ক্যাশ অন ডেলিভারিতে হোম ডেলিভারি দেওয়া হয়!"
                  />
                </div>

                <div>
                  <label className="text-[10px] text-gray-400 font-bold block mb-0.5">ব্যানারের মূল বড় হেডিং (Hero Title)</label>
                  <input
                    type="text"
                    required
                    value={heroTitle}
                    onChange={(e) => setHeroTitle(e.target.value)}
                    className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2.5 px-3 focus:outline-none text-xs"
                  />
                </div>

                <div>
                  <label className="text-[10px] text-gray-400 font-bold block mb-0.5">ব্যানারের ছোট বিবরণী (Hero Subtitle)</label>
                  <textarea
                    required
                    rows={2}
                    value={heroSubtitle}
                    onChange={(e) => setHeroSubtitle(e.target.value)}
                    className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2 px-3 focus:outline-none text-xs"
                  />
                </div>
              </div>

              {/* section 2: Contact Numbers */}
              <div className="space-y-3 pt-3 border-t border-gray-100">
                <span className="text-xs font-bold text-emerald-800 tracking-wider uppercase block">২. যোগাযোগ ও সোশ্যাল লিংক</span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] text-gray-400 font-bold block mb-0.5">অফিসিয়াল ফোন নম্বর</label>
                    <input
                      type="tel"
                      required
                      value={storePhone}
                      onChange={(e) => setStorePhone(e.target.value)}
                      className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2 px-3 focus:outline-none text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-400 font-bold block mb-0.5">অফিসিয়াল হোয়াটসঅ্যাপ নম্বর</label>
                    <input
                      type="tel"
                      required
                      value={storeWhatsapp}
                      onChange={(e) => setStoreWhatsapp(e.target.value)}
                      className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2 px-3 focus:outline-none text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] text-gray-400 font-bold block mb-0.5">ফেসবুক পেজ লিংক</label>
                  <input
                    type="url"
                    required
                    value={storeFB}
                    onChange={(e) => setStoreFB(e.target.value)}
                    className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2 px-3 focus:outline-none text-xs"
                  />
                </div>

                <div>
                  <label className="text-[10px] text-gray-400 font-bold block mb-0.5">হেড অফিসিয়াল ঠিকানা</label>
                  <textarea
                    required
                    rows={2}
                    value={storeAddress}
                    onChange={(e) => setStoreAddress(e.target.value)}
                    className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-2 px-3 focus:outline-none text-xs"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-3 bg-emerald-800 hover:bg-emerald-700 text-white font-extrabold rounded-2xl text-xs shadow-md cursor-pointer transition-all active:scale-95"
                >
                  গ্লোবাল ওয়েবসাইট ও লেআউট সেটিংস আপডেট করুন 💾
                </button>
              </div>
            </form>
          </div>
        )}

      </div>

    </div>
  );
}
