/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import {
  Search,
  Filter,
  ShoppingCart,
  Phone,
  MessageCircle,
  Eye,
  Settings,
  X,
  Sparkles,
  MapPin,
  TrendingUp,
  RotateCcw,
  BookOpen,
  ArrowRight,
  User,
  Star,
  CheckCircle,
  Clock,
  ShieldCheck,
  AlertCircle
} from "lucide-react";
import Navbar from "./components/Navbar";
import WeatherWidget from "./components/WeatherWidget";
import AIChatbot from "./components/AIChatbot";
import ProductCard from "./components/ProductCard";
import ProductDetailsModal from "./components/ProductDetailsModal";
import AdminPanel from "./components/AdminPanel";
import AgricultureBlog from "./components/AgricultureBlog";
import ContactSection from "./components/ContactSection";
import YasinLogo from "./components/YasinLogo";
import { Product, Order, BlogPost, ContactMessage, MarketPrice } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");

  // Live state from full-stack data endpoints
  const [products, setProducts] = useState<Product[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [marketPrices, setMarketPrices] = useState<MarketPrice[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  // Fetch status indicators
  const [loadingProducts, setLoadingProducts] = useState<boolean>(false);
  const [loadingMarket, setLoadingMarket] = useState<boolean>(false);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("সব ওষুধ");
  const [sortBy, setSortBy] = useState<string>("default");

  // Selection details state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Cart & Shopping state
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [cartCheckoutSuccess, setCartCheckoutSuccess] = useState<Order | null>(null);

  // Authenticated states
  const [isLoginOpen, setIsLoginOpen] = useState<boolean>(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [userRole, setUserRole] = useState<"admin" | "manager" | null>(null);

  // Login Form states
  const [emailInput, setEmailInput] = useState<string>("");
  const [passwordInput, setPasswordInput] = useState<string>("");

  // Order Search / Tracking stats on homepage
  const [homeTrackingId, setHomeTrackingId] = useState<string>("");
  const [homeTrackingResult, setHomeTrackingResult] = useState<Order | null>(null);
  const [homeTrackingError, setHomeTrackingError] = useState<string>("");

  // Customer COD checkout forms inside actual Cart Drawer
  const [cartName, setCartName] = useState<string>(" ");
  const [cartPhone, setCartPhone] = useState<string>(" ");
  const [cartAddress, setCartAddress] = useState<string>(" ");
  const [cartLoading, setCartLoading] = useState<boolean>(false);

  // Dynamic customization settings
  const [siteSettings, setSiteSettings] = useState({
    siteName: "ইয়াছিন ক্রপ কেয়ার",
    heroTitle: "আপনার ফসলের সঠিক সমাধান ও নির্ভরযোগ্য সেবা",
    heroSubtitle: "আধুনিক কৃষি প্রযুক্তির সাথে ইয়াছিন ক্রপ কেয়ার - আমরা আছি সবসময় কৃষকের হাসির পাশে।",
    noticeText: "🚚 আমাদের যেকোনো ওষুধ দেশজুড়ে ক্যাশ অন ডেলিভারিতে হোম ডেলিভারি দেওয়া হয়!",
    phone: "01300721047",
    whatsapp: "01300721047",
    facebook: "https://www.facebook.com/share/1H3bSztxkd/",
    address: "বাগদা হাট, গোবিন্দগঞ্জ, গাইবান্ধা, বাংলাদেশ",
    deliveryCharge: 0
  });

  // Central initial loader
  useEffect(() => {
    fetchProducts();
    fetchBlogs();
    fetchMarketPrices();
    fetchOrders();
    fetchMessages();
    fetchSettings();
  }, []);

  async function fetchSettings() {
    try {
      const res = await fetch("/api/settings");
      if (res.ok) {
        const data = await res.json();
        setSiteSettings(prev => ({
          siteName: data.siteName || prev.siteName,
          heroTitle: data.heroTitle || prev.heroTitle,
          heroSubtitle: data.heroSubtitle || prev.heroSubtitle,
          noticeText: data.noticeText || prev.noticeText,
          phone: data.phone || prev.phone,
          whatsapp: data.whatsapp || prev.whatsapp,
          facebook: data.facebook || prev.facebook,
          address: data.address || prev.address,
          deliveryCharge: typeof data.deliveryCharge !== "undefined" ? Number(data.deliveryCharge) : prev.deliveryCharge
        }));
      }
    } catch (err) {
      console.error(err);
    }
  }

  async function fetchProducts() {
    setLoadingProducts(true);
    try {
      const res = await fetch("/api/products");
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingProducts(false);
    }
  }

  async function fetchBlogs() {
    try {
      const res = await fetch("/api/blogs");
      if (res.ok) {
        const data = await res.json();
        setBlogs(data);
      }
    } catch (err) {
      console.error(err);
    }
  }

  async function fetchMarketPrices() {
    setLoadingMarket(true);
    try {
      const res = await fetch("/api/market-prices");
      if (res.ok) {
        const data = await res.json();
        setMarketPrices(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingMarket(false);
    }
  }

  async function fetchOrders() {
    try {
      const res = await fetch("/api/orders");
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (err) {
      console.error(err);
    }
  }

  async function fetchMessages() {
    try {
      const res = await fetch("/api/messages");
      if (res.ok) {
        const data = await res.json();
        setMessages(data);
      }
    } catch (err) {
      console.error(err);
    }
  }

  // Reload one specific product (useful to reflect newly submitted reviews instantly)
  async function reloadSpecificProduct(productId: string) {
    try {
      const res = await fetch("/api/products");
      if (res.ok) {
        const data: Product[] = await res.json();
        setProducts(data);
        const match = data.find((p) => p.id === productId);
        if (match) {
          setSelectedProduct(match);
        }
      }
    } catch (err) {
      console.error(err);
    }
  }

  // Add Item to cart
  function handleAddToCart(product: Product) {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    // Open Cart drawer for immediate customer response
    setIsCartOpen(true);
  }

  // Remove item from Cart drawer
  function handleRemoveFromCart(productId: string) {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  }

  // Increment item in Cart
  function handleQuantityChange(productId: string, delta: number) {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            return { ...item, quantity: Math.max(1, item.quantity + delta) };
          }
          return item;
        })
    );
  }

  // Clear Cart
  function handleClearCart() {
    setCart([]);
    setCartCheckoutSuccess(null);
  }

  // Execute full Multi-item Checkout inside sliding Cart Drawer
  async function handleCartCheckout(e: React.FormEvent) {
    e.preventDefault();
    if (!cartName.trim() || !cartPhone.trim() || !cartAddress.trim()) {
      alert("ডেলিভারির জন্য নাম, ফোন নম্বর এবং সম্পূর্ণ ঠিকানা সঠিকভাবে টাইপ করুন।");
      return;
    }

    setCartLoading(true);
    const cartTotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0) + siteSettings.deliveryCharge;

    const payload = {
      customerName: cartName,
      phone: cartPhone,
      address: cartAddress,
      items: cart.map((item) => ({
        productId: item.product.id,
        productName: item.product.name,
        price: item.product.price,
        quantity: item.quantity
      })),
      totalAmount: cartTotal,
      paymentMethod: "cod"
    };

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const orderData: Order = await res.json();
        setCartCheckoutSuccess(orderData);
        setCart([]);
        setCartName("");
        setCartPhone("");
        setCartAddress("");
        fetchOrders(); // refresh data index
      } else {
        alert("অর্ডার বুকিং করতে ক্রুটি তৈরি হয়েছে। দয়া করে আবার চেষ্টা করুন।");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setCartLoading(false);
    }
  }

  // Handle Home tracing order status
  async function handleHomeOrderTrack(e: React.FormEvent) {
    e.preventDefault();
    setHomeTrackingResult(null);
    setHomeTrackingError("");

    if (!homeTrackingId.trim()) return;

    try {
      const res = await fetch(`/api/orders/track/${homeTrackingId.trim()}`);
      if (res.ok) {
        const data = await res.json();
        setHomeTrackingResult(data);
      } else {
        setHomeTrackingError("দুঃখিত! এই ট্র্যাকিং আইডি সমৃদ্ধ কোনো অর্ডার ডেটাবেজে পাওয়া যায়নি। সঠিক আইডি লিখুন।");
      }
    } catch (err) {
      console.error(err);
    }
  }

  // Admin and manager credential login authentication system
  function handleLoginSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleanEmail = emailInput.trim().toLowerCase();

    if (cleanEmail === "yasincropcare@gmail.com" && passwordInput === "Kazi.kawsar.11") {
      setIsLoggedIn(true);
      setUserRole("admin");
      setIsLoginOpen(false);
      setActiveTab("admin");
    } else {
      alert("দুঃখিত! ভুল ইমেইল অথবা পাসওয়ার্ড দেওয়া হয়েছে। দয়া করে আবার সঠিক তথ্য টাইপ করুন।");
    }
  }

  function handleLogout() {
    setIsLoggedIn(false);
    setUserRole(null);
    setActiveTab("home");
  }

  // Products filters search categorization
  const filteredProducts = products
    .filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.targetCrop.toLowerCase().includes(searchQuery.toLowerCase());
      
      let matchesCat = false;
      if (selectedCategory === "সব ওষুধ") {
        matchesCat = true;
      } else if (selectedCategory === "🔥 জনপ্রিয়") {
        matchesCat = !!p.isPopular;
      } else {
        matchesCat = p.category === selectedCategory;
      }
      return matchesSearch && matchesCat;
    })
    .sort((a, b) => {
      if (sortBy === "price_asc") return a.price - b.price;
      if (sortBy === "price_desc") return b.price - a.price;
      return 0; // default no sort
    });

  const cartTotalAmount = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 pb-20 md:pb-0 font-sans leading-normal tracking-normal">
      
      {/* Prime Header navigation bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        openCart={() => setIsCartOpen(true)}
        isLoggedIn={isLoggedIn}
        userRole={userRole}
        onLogout={handleLogout}
        onOpenLogin={() => setIsLoginOpen(true)}
        siteName={siteSettings.siteName}
      />

      {/* Ticker / Urgent Info Customizer Banner */}
      <div className="bg-amber-400 text-amber-950 text-xs sm:text-sm font-bold py-2.5 border-b border-amber-500 shadow-inner select-none">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between whitespace-nowrap animate-pulse overflow-hidden">
          <div className="flex items-center space-x-2 truncate">
            <span className="px-2 py-0.5 bg-amber-950 text-amber-300 rounded text-[9px] uppercase tracking-wider font-black flex-shrink-0">জরুরী নোটিশ</span>
            <span className="truncate text-xs sm:text-xs md:text-sm">{siteSettings.noticeText}</span>
          </div>
          <span className="hidden md:inline text-xs underline cursor-pointer hover:text-amber-800 shrink-0 font-extrabold" onClick={() => {
            const el = document.getElementById("contact-us-section");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}>পরামর্শ ও অর্ডারের জন্য এখনই কল করুন 📞</span>
        </div>
      </div>

      {/* Main Container view */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* VIEW 1: HOME PAGE */}
        {activeTab === "home" && (
          <div className="space-y-10">
            {/* Stunning Agricultural Hero Banner Section */}
            <div className="bg-gradient-to-br from-emerald-900 via-emerald-950 to-teal-900 text-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden">
              {/* Absolutes and styled circular items */}
              <div className="absolute right-0 top-0 w-80 h-80 bg-gradient-to-bl from-teal-400/10 to-transparent rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
              <div className="absolute left-10 bottom-0 w-60 h-60 bg-emerald-700/10 rounded-full blur-2xl -ml-20 -mb-20 pointer-events-none" />

              <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                {/* Text and Core Search parameters */}
                <div className="md:col-span-7 space-y-5">
                  <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-white/10 rounded-full border border-white/15 backdrop-blur-sm self-start text-xs text-amber-300 font-bold">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
                    <span>১০০% বিশ্বস্ত এবং মানসম্মত শস্য যত্ন সেবা</span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                    {siteSettings.heroTitle} <br />
                    <span className="text-amber-300">{siteSettings.siteName}</span>
                  </h1>

                  <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed max-w-xl">
                    {siteSettings.heroSubtitle}
                  </p>

                  {/* Integrated Home Search bar */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setActiveTab("products");
                    }}
                    className="bg-white p-2 rounded-2xl flex items-center shadow-lg border border-emerald-800/20 max-w-lg"
                  >
                    <Search className="w-5 h-5 text-emerald-800 ml-2.5 flex-shrink-0" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="কীটনাশক, সার, বীজ বা ফসলের নাম লিখে খুঁজুন..."
                      className="flex-1 bg-transparent border-none outline-none text-emerald-950 font-bold py-2 px-3 text-xs sm:text-sm placeholder-emerald-800/50"
                    />
                    <button
                      type="submit"
                      className="bg-emerald-800 hover:bg-emerald-700 text-white font-extrabold px-4 sm:px-6 py-2 rounded-xl transition-all text-xs sm:text-sm cursor-pointer"
                    >
                      অনুসন্ধান
                    </button>
                  </form>
                </div>

                {/* Right Hero Illustration Grid */}
                <div className="md:col-span-5 grid grid-cols-2 gap-4">
                  
                  {/* Category Fast Button 1: Pesticides */}
                  <div
                    onClick={() => {
                      setSelectedCategory("কীটনাশক");
                      setActiveTab("products");
                    }}
                    className="p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-amber-400 hover:text-emerald-950 hover:-translate-y-1 transition-all cursor-pointer text-center group"
                  >
                    <span className="text-4xl block mb-2 filter drop-shadow">🐛</span>
                    <h3 className="font-bold text-xs sm:text-sm">কীটনাশক</h3>
                    <p className="text-[10px] opacity-75 mt-0.5">সবুজ পাতা রক্ষা</p>
                  </div>

                  {/* Category Fast Button 2: Fungicides */}
                  <div
                    onClick={() => {
                      setSelectedCategory("ছত্রাকনাশক");
                      setActiveTab("products");
                    }}
                    className="p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-amber-400 hover:text-emerald-950 hover:-translate-y-1 transition-all cursor-pointer text-center group"
                  >
                    <span className="text-4xl block mb-2 filter drop-shadow">🍄</span>
                    <h3 className="font-bold text-xs sm:text-sm">ছত্রাকনাশক</h3>
                    <p className="text-[10px] opacity-75 mt-0.5">পচা ও ধসা নিরাময়</p>
                  </div>

                  {/* Category Fast Button 3: fertilizers */}
                  <div
                    onClick={() => {
                      setSelectedCategory("সার");
                      setActiveTab("products");
                    }}
                    className="p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-amber-400 hover:text-emerald-950 hover:-translate-y-1 transition-all cursor-pointer text-center group"
                  >
                    <span className="text-4xl block mb-2 filter drop-shadow">🧪</span>
                    <h3 className="font-bold text-xs sm:text-sm">সার ও পুষ্টি</h3>
                    <p className="text-[10px] opacity-75 mt-0.5">উর্বরতা বৃদ্ধি সার</p>
                  </div>

                  {/* Category Fast Button 4: Chatbot */}
                  <div
                    onClick={() => {
                      setActiveTab("products");
                    }}
                    className="p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-amber-400 hover:text-emerald-950 hover:-translate-y-1 transition-all cursor-pointer text-center group bg-amber-400 text-emerald-950"
                  >
                    <span className="text-4xl block mb-2 filter drop-shadow">👨🔬</span>
                    <h3 className="font-black text-xs sm:text-sm">এআই পরামর্শ</h3>
                    <p className="text-[10px] font-bold opacity-75 mt-0.5">রোগবালাই চেক</p>
                  </div>

                </div>

              </div>
            </div>

            {/* Weather Advisor and AI Doctor Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {/* Weather warning monitor */}
              <WeatherWidget />

              {/* AIChatbot instant helper widget */}
              <div className="flex flex-col h-full">
                <AIChatbot />
              </div>
            </div>

            {/* Featured Crop Medicines slider preview */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-gray-950 flex items-center space-x-2">
                    <span className="text-amber-500">🔥</span>
                    <span>আমাদের জনপ্রিয় ওষুধ ও সারসমূহ</span>
                  </h2>
                  <p className="text-xs text-gray-400 mt-0.5">ইয়াছিন ক্রপ কেয়ার সাজেস্টেড ও এলাকায় নির্ভরযোগ্য ফসল উন্নয়ন ও রোগ নিরাময় ঔষধ তালিকা</p>
                </div>
                <button
                  onClick={() => {
                    setSelectedCategory("🔥 জনপ্রিয়");
                    setActiveTab("products");
                  }}
                  className="flex items-center space-x-1 text-sm font-bold text-emerald-800 hover:text-emerald-700 hover:underline"
                >
                  <span>সব ওষুধ দেখুন</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Grid showing popular products or fallback first 3 items */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {(products.filter(p => p.isPopular).length > 0
                  ? products.filter(p => p.isPopular).slice(0, 6)
                  : products.slice(0, 3)
                ).map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    onOpenDetails={(p) => setSelectedProduct(p)}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            </div>

            {/* COD Local Order Tracking form representation */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-100 shadow-xl grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              <div className="lg:col-span-1 space-y-2">
                <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider inline-block">ট্র্যাকিং ডেস্ক</span>
                <h3 className="text-xl font-bold text-gray-950">আপনার ডেলিভারির গতিবিধি ট্র্যাক করুন</h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  পণ্য অর্ডার করার সময় প্রাপ্ত ৬ সংখ্যার ট্র্যাকিং আইডি কোড (YCC-XXXXXX) লিখুন এবং লাইভ শিপমেন্ট স্ট্যাটাস চেক করুন।
                </p>
              </div>

              <div className="lg:col-span-2 space-y-4">
                <form onSubmit={handleHomeOrderTrack} className="flex flex-col sm:flex-row items-stretch gap-2">
                  <input
                    type="text"
                    required
                    value={homeTrackingId}
                    onChange={(e) => setHomeTrackingId(e.target.value)}
                    placeholder="উদা: YCC-902183"
                    className="flex-1 bg-slate-50 border border-gray-200 text-gray-800 rounded-xl py-3 px-4 focus:outline-none focus:ring-1 focus:ring-emerald-700 text-sm font-bold placeholder-gray-400"
                  />
                  <button
                    type="submit"
                    className="bg-emerald-800 hover:bg-emerald-700 text-white font-extrabold px-6 py-3 rounded-xl transition-all text-xs sm:text-sm cursor-pointer shadow"
                  >
                    ট্র্যাক করুন
                  </button>
                </form>

                {homeTrackingError && (
                  <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-red-700 text-xs flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{homeTrackingError}</span>
                  </div>
                )}

                {/* Display shipment track results */}
                {homeTrackingResult && (
                  <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 sm:p-5 text-xs sm:text-sm space-y-3">
                    <div className="flex items-center justify-between border-b border-emerald-100/50 pb-2 mb-2">
                      <div>
                        <span className="font-bold text-gray-500">অনলাইন ডেলিভারি বিবরণ:</span>
                        <h4 className="font-extrabold text-emerald-950">ক্রেতা: {homeTrackingResult.customerName}</h4>
                      </div>
                      <span className="inline-block px-3 py-1 rounded-full bg-emerald-850 text-amber-300 font-bold text-[10px] tracking-wider uppercase border border-emerald-700/40">
                        {homeTrackingResult.status === "pending" ? "অপেক্ষমান" : homeTrackingResult.status === "processing" ? "প্রসেসিং" : homeTrackingResult.status === "delivered" ? "ডেলিভারি সম্পন্ন" : "বাতিলকৃত"}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 font-semibold text-gray-700">
                      <div>
                        <span>শিপিং ঠিকানায় প্রেরণস্থল:</span>
                        <p className="font-bold text-gray-900 mt-0.5">{homeTrackingResult.address}</p>
                      </div>
                      <div>
                        <span>ফোন নম্বর:</span>
                        <p className="font-mono text-gray-900 mt-0.5">{homeTrackingResult.phone}</p>
                      </div>
                    </div>

                    <div className="border-t border-emerald-100/50 pt-2 flex items-center justify-between text-xs font-black">
                      <span>মোট ক্যাশ পরিশোধযোগ্য:</span>
                      <span className="font-mono text-emerald-800 text-base">৳{homeTrackingResult.totalAmount}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* INTACT FULL CONTACT SECTION ON HOME/FIRST PAGE */}
            <div id="contact-us-section" className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-100 shadow-xl space-y-6 scroll-mt-20">
              <div className="text-center max-w-xl mx-auto space-y-2 mb-4">
                <span className="text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider inline-block">আমাদের অফিস ও সার্ভিসপয়েন্ট</span>
                <h3 className="text-2xl sm:text-3xl font-black text-emerald-950">আমাদের সাথে যোগাযোগ করুন</h3>
                <p className="text-xs text-gray-500 leading-relaxed">যেকোনো সঠিক ও নির্ভরযোগ্য ফসল চিকিৎসা, ওষুধের পরামর্শ বা অর্ডার সংক্রান্ত বিষয়ে আমাদের বিশেষজ্ঞ টিমের সাথে সরাসরি যোগাযোগ করুন।</p>
              </div>
              <ContactSection
                siteName={siteSettings.siteName}
                phone={siteSettings.phone}
                whatsapp={siteSettings.whatsapp}
                facebook={siteSettings.facebook}
                address={siteSettings.address}
              />
            </div>

          </div>
        )}

        {/* VIEW 2: PRODUCTS CATALOG PAGE */}
        {activeTab === "products" && (
          <div className="space-y-6">
            <div className="border-b border-emerald-100 pb-4 mb-3">
              <h2 className="text-xl sm:text-2xl font-black text-emerald-950">সব ধরনের কৃষি ওষুধ ও সার তালিকা</h2>
              <p className="text-xs text-slate-400 mt-0.5">সবুজ পাতা, সতেজ কাণ্ড এবং শতভাগ উচ্চফলনশীল চমৎকার চাষাবাদ ঔষধপত্র</p>
            </div>

            {/* Filter control bar row */}
            <div className="bg-white border border-emerald-55 rounded-2xl p-4 shadow-sm flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
              
              {/* Category selector row */}
              <div className="flex items-center space-x-1.5 overflow-x-auto whitespace-nowrap scrollbar-none pb-2 lg:pb-0">
                {["সব ওষুধ", "🔥 জনপ্রিয়", "কীটনাশক", "ছত্রাকনাশক", "সার", "আগাছানাশক", "বীজ", "গ্রোথ বুস্টার"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      selectedCategory === cat ? "bg-emerald-800 text-white shadow-sm" : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Sorting and Search */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="ধান, আলু, মরিচ..."
                    className="bg-slate-50 border border-gray-200 text-gray-800 rounded-xl py-1.5 pl-9 pr-4 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-700 placeholder-gray-400"
                  />
                </div>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-slate-50 border border-gray-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-600 font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-700"
                >
                  <option value="default">সাধারণ তালিকা</option>
                  <option value="price_asc">মূল্য: কম থেকে বেশি</option>
                  <option value="price_desc">মূল্য: বেশি থেকে কম</option>
                </select>
              </div>

            </div>

            {/* Catalog Grid Area */}
            {loadingProducts ? (
              <div className="py-24 flex flex-col items-center justify-center space-y-3">
                <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
                <p className="text-gray-500 text-sm">নতুন কৃষি ঔষধ তালিকা লোড হচ্ছে...</p>
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onOpenDetails={(item) => setSelectedProduct(item)}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center bg-white border border-gray-100 rounded-3xl p-8 space-y-3">
                <AlertCircle className="w-8 h-8 text-gray-400 mx-auto" />
                <h4 className="font-bold text-gray-950">কোনো ওষুধ খুঁজে পাওয়া যায়নি!</h4>
                <p className="text-xs text-gray-400 max-w-sm mx-auto">
                  দয়া করে ফিল্টার পরিবর্তন করুন অথবা অনুসন্ধানের বিষয়টি পরীক্ষা করুন। এছাড়া সরাসরি আমাদের এআই রোগ বিশেষজ্ঞের সুপরামর্শ নিতে পারেন।
                </p>
              </div>
            )}
          </div>
        )}

        {/* VIEW 3: BLOGS ARCHIVE */}
        {activeTab === "blog" && (
          <AgricultureBlog blogs={blogs} />
        )}

        {/* VIEW 5: WEATHER PAGE */}
        {activeTab === "weather" && (
          <div className="max-w-3xl mx-auto">
            <WeatherWidget />
          </div>
        )}

        {/* VIEW 6: SECURE ADMIN / MANAGER CONSOLE CONTROL */}
        {activeTab === "admin" && isLoggedIn && (
          <AdminPanel
            products={products}
            orders={orders}
            messages={messages}
            marketPrices={marketPrices}
            role={userRole || "manager"}
            onProductUpdated={() => {
              fetchProducts();
            }}
            onRefreshOrders={fetchOrders}
            onRefreshMessages={fetchMessages}
            onRefreshPrices={fetchMarketPrices}
            onSettingsUpdated={fetchSettings}
          />
        )}

      </main>

      {/* FOOTER AREA */}
      <footer className="bg-emerald-950 text-white mt-16 py-8 border-t border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row justify-between items-center border-b border-emerald-800/60 pb-6 gap-4">
            <div className="flex items-center space-x-4">
              <div className="p-1.5 bg-white rounded-full flex-shrink-0 shadow-md">
                <YasinLogo size={50} />
              </div>
              <div>
                <span className="text-lg font-black block tracking-wide">{siteSettings.siteName}</span>
                <span className="text-[10px] text-emerald-300 block -mt-1 tracking-wider uppercase">MODERN SMART CROP CARE - BANGLADESH</span>
                <div className="mt-1 text-xs text-emerald-400">
                  <span className="text-emerald-200 font-bold">যোগাযোগ:</span> <strong className="text-amber-300">{siteSettings.phone}</strong> | {siteSettings.address}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-emerald-200">
              <button onClick={() => setActiveTab("home")} className="hover:underline">ভূমিকা হোম</button>
              <span>•</span>
              <button onClick={() => setActiveTab("products")} className="hover:underline">সবুজ ওষুধ ক্যাটালগ</button>
              <span>•</span>
              <button onClick={() => setActiveTab("blog")} className="hover:underline">আধুনিক কৃষি ব্লগ</button>
              <span>•</span>
              <span>•</span>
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
                className="hover:underline text-amber-300 font-bold"
              >
                আমাদের সাথে যোগাযোগ করুন
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-emerald-400 font-semibold gap-3">
            <p>© {new Date().getFullYear()} {siteSettings.siteName}। সর্বস্বত্ব সংরক্ষিত। {siteSettings.address}।</p>
            <p>ডিজাইন্ড ও বিল্ড ফর স্মার্ট ফার্মিং এন্ড এগ্রিকালচার কেয়ার</p>
          </div>
        </div>
      </footer>

      {/* BOTTOM MOBILE CENTRAL ACTION TRIGGER CHATBOT BUBBLE */}
      <div 
        onClick={() => {
          setActiveTab("home");
          alert("আমাদের এআই কৃষিবিদ চ্যাটবট ব্যবহারের জন্য হোমপেইজে স্ক্রোল করুন। যেকোনো কৃষি ও ফসল চিকিৎসার দ্রুত ডায়াগনস্টিক পরামর্শ জানতে এটি প্রস্তুত!");
        }}
        className="md:hidden fixed bottom-18 right-4 bg-amber-400 text-emerald-950 p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all cursor-pointer z-40 border-2 border-emerald-900"
        title="এআই রোগ বিশেষজ্ঞ চ্যাটবট"
      >
        <span className="text-xl">👨🔬</span>
      </div>

      {/* DYNAMIC COMPONENT: PRODUCT DETAILS MODAL OVERLAY */}
      {selectedProduct && (
        <ProductDetailsModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onOrderCompleted={(order) => {
            setSelectedProduct(null);
            setCartCheckoutSuccess(order);
            setIsCartOpen(true);
          }}
          onReloadProduct={reloadSpecificProduct}
        />
      )}

      {/* DYNAMIC SLIDING CAR OR SHOPPING CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs">
          <div className="absolute inset-0 overflow-hidden">
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <div className="pointer-events-auto w-screen max-w-md transform transition-all duration-300">
                
                <div className="flex h-full flex-col bg-white shadow-2xl overflow-y-auto">
                  
                  {/* Cart Drawer Header */}
                  <div className="p-5 bg-emerald-900 text-white flex justify-between items-center shadow">
                    <div className="flex items-center space-x-2">
                      <ShoppingCart className="w-5 h-5 text-amber-300" />
                      <h3 className="text-md font-bold">আমার শপিং কার্ট</h3>
                    </div>
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        setCartCheckoutSuccess(null);
                      }}
                      className="p-1.5 text-emerald-100 hover:text-white rounded-full bg-emerald-800/40"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Cart Contents Display */}
                  <div className="flex-1 p-5 space-y-4">
                    
                    {/* CASE 1: Show Order Success Receipt popup */}
                    {cartCheckoutSuccess ? (
                      <div className="text-center py-6 space-y-4">
                        <div className="w-16 h-16 bg-emerald-50 text-emerald-800 rounded-full flex items-center justify-center text-4xl mx-auto shadow-inner border border-emerald-100">
                          ✓
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-lg font-black text-emerald-950">অর্ডার বুকিং সফল হয়েছে!</h4>
                          <p className="text-xs text-gray-500">আপনার অর্ডারটি চূড়ান্ত করা হয়েছে। নিচের ট্র্যাকিং নম্বরটি কপি করে রাখুন।</p>
                        </div>

                        <div className="bg-slate-50 border border-gray-25/60 p-4 rounded-2xl">
                          <span className="text-[10px] text-gray-400 font-bold block uppercase">লাইভ শিপমেন্ট ট্র্যাকিং আইডি</span>
                          <span className="text-lg font-black text-emerald-800 tracking-wider font-mono select-all">
                            {cartCheckoutSuccess.trackingId}
                          </span>
                        </div>

                        <div className="text-xs text-gray-600 leading-relaxed max-w-xs mx-auto">
                          আমাদের গোবিন্দগঞ্জ গাইবান্ধা ইয়াছিন ক্রপ কেয়ার সেন্টারের প্যাকেজিং টিম আপনার মোবাইল নম্বর (<strong className="font-mono">{cartCheckoutSuccess.phone}</strong>) এ কল করে ক্যাশ-অন-ডেলিভারি ডেলিভারি প্রসেস করার প্রস্তুতি নিবে।
                        </div>

                        <div className="pt-2 flex items-center space-x-2">
                          <button
                            onClick={() => {
                              setIsCartOpen(false);
                              setCartCheckoutSuccess(null);
                            }}
                            className="flex-1 bg-emerald-800 text-white font-bold py-2.5 rounded-xl text-xs transition-all cursor-pointer"
                          >
                            দোকানে ফিরুন
                          </button>
                        </div>
                      </div>
                    ) : cart.length > 0 ? (
                      
                      // CASE 2: Show list of chosen products inside cart
                      <div className="space-y-4 flex flex-col h-full">
                        
                        {/* List items block */}
                        <div className="space-y-3 divide-y divide-gray-100 max-h-[220px] overflow-y-auto pr-1 scrollbar-none">
                          {cart.map((item) => (
                            <div key={item.product.id} className="pt-3 first:pt-0 flex items-center justify-between gap-2.5">
                              {/* product visual */}
                              <span className="text-3xl bg-gray-50 border border-gray-100 rounded-xl p-2 shrink-0">{item.product.image}</span>

                              {/* quantity adjustment layout */}
                              <div className="flex-1 space-y-0.5">
                                <h4 className="font-extrabold text-xs text-gray-900 line-clamp-1">{item.product.name}</h4>
                                <p className="text-[11px] text-emerald-800 font-bold font-mono">৳{item.product.price} / প্রতি ইউনিট</p>
                                
                                <div className="flex items-center space-x-2 pt-0.5 font-bold">
                                  <button
                                    onClick={() => handleQuantityChange(item.product.id, -1)}
                                    className="px-1.5 bg-gray-100 rounded text-xs"
                                  >
                                    -
                                  </button>
                                  <span className="text-xs font-mono">{item.quantity}</span>
                                  <button
                                    onClick={() => handleQuantityChange(item.product.id, 1)}
                                    className="px-1.5 bg-gray-100 rounded text-xs"
                                  >
                                    +
                                  </button>
                                </div>
                              </div>

                              {/* subtotal display */}
                              <div className="text-right space-y-1">
                                <div className="font-black font-mono text-emerald-950 text-xs">
                                  ৳{item.product.price * item.quantity}
                                </div>
                                <button
                                  onClick={() => handleRemoveFromCart(item.product.id)}
                                  className="text-[10px] text-red-500 hover:underline font-bold"
                                >
                                  মুছুন
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Bill Amount representation block */}
                        <div className="border-t border-gray-200 pt-3 space-y-1.5 text-xs text-gray-600 font-semibold">
                          <div className="flex justify-between">
                            <span>পণ্যের মূল্য:</span>
                            <span className="font-mono">৳{cartTotalAmount}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>ডেলিভারি চার্জ:</span>
                            <span className="font-mono">৳{siteSettings.deliveryCharge}</span>
                          </div>
                          <div className="flex justify-between font-black text-gray-900 text-sm pt-1 border-t border-gray-100">
                            <span>মোট পরিশোধযোগ্য বিল:</span>
                            <span className="font-mono text-emerald-800 text-base">৳{cartTotalAmount + siteSettings.deliveryCharge}</span>
                          </div>
                        </div>

                        {/* Booking form right inside Cart drawer */}
                        <form onSubmit={handleCartCheckout} className="border-t border-gray-100 pt-4 space-y-3.5">
                          <h4 className="text-xs font-bold text-gray-800 uppercase block tracking-wide">ক্যাশ অন ডেলিভারি (COD) দ্রুত বুকিং ফরম:</h4>

                          <div>
                            <label className="text-[10px] text-gray-400 font-bold block mb-0.5">আপনার নাম *</label>
                            <input
                              type="text"
                              required
                              value={cartName}
                              onChange={(e) => setCartName(e.target.value)}
                              placeholder="মো: খলিলুর রহমান"
                              className="w-full bg-slate-50 border border-gray-200 rounded-xl py-2 px-3 text-xs focus:ring-1 focus:ring-emerald-800"
                            />
                          </div>

                          <div>
                            <label className="text-[10px] text-gray-400 font-bold block mb-0.5">মোবাইল নম্বর *</label>
                            <input
                              type="tel"
                              required
                              value={cartPhone}
                              onChange={(e) => setCartPhone(e.target.value)}
                              placeholder="017XXXXXXXX"
                              className="w-full bg-slate-50 border border-gray-200 rounded-xl py-2 px-3 text-xs focus:ring-1 focus:ring-emerald-800 font-mono"
                            />
                          </div>

                          <div>
                            <label className="text-[10px] text-gray-400 font-bold block mb-0.5">ডেলিভারি ঠিকানা (গ্রাম, থানা, জেলা) *</label>
                            <textarea
                              required
                              rows={2}
                              value={cartAddress}
                              onChange={(e) => setCartAddress(e.target.value)}
                              placeholder="উদা: গ্রাম: বাগদা, ডাকঘর: গোবিন্দগঞ্জ, জেলা: গাইবান্ধা"
                              className="w-full bg-slate-50 border border-gray-200 rounded-xl py-2 px-3 text-xs focus:ring-1 focus:ring-emerald-800"
                            />
                          </div>

                          <button
                            type="submit"
                            disabled={cartLoading}
                            className="w-full bg-emerald-800 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs sm:text-sm shadow cursor-pointer transition-all disabled:opacity-50"
                          >
                            {cartLoading ? "অর্ডার বুকিং করা হচ্ছে..." : "অর্ডার বুক করুন"}
                          </button>
                        </form>

                      </div>

                    ) : (
                      // Empty state
                      <div className="py-20 text-center space-y-3.5 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                        <span className="text-5xl block">🛒</span>
                        <h4 className="font-bold text-gray-900">আপনার কার্ট খালি রয়েছে</h4>
                        <p className="text-xs text-gray-400 max-w-[200px] mx-auto leading-relaxed">
                          প্রোডাক্ট তালিকা থেকে ওষুধ বা সার পছন্দ করে 'কার্টে নিন' ক্লিক করলেই তা এখানে যুক্ত হবে।
                        </p>
                      </div>
                    )}

                  </div>

                </div>

              </div>
            </div>
          </div>
        </div>
      )}

      {/* ADMIN / MANAGER LOGIN SHEET MODAL OVERLAY */}
      {isLoginOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl max-w-md w-full p-6 sm:p-8 relative">
            
            <button
              onClick={() => setIsLoginOpen(false)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 rounded-full focus:outline-none"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center space-y-1 mb-6">
              <div className="w-12 h-12 bg-emerald-55 border border-emerald-100 text-emerald-800 rounded-2xl flex items-center justify-center text-xl mx-auto shadow-inner">
                🔐
              </div>
              <h3 className="text-lg font-black text-gray-900">ইয়াছিন ক্রপ কেয়ার গেটওয়ে</h3>
              <p className="text-xs text-slate-500 font-medium">এই এডমিন ড্যাশবোর্ড প্যানেলটি সুরক্ষিত এবং অ্যাক্সেস সীমাবদ্ধ। শুধুমাত্র এডমিন তার ইমেইল ও সিক্রেট পাসওয়ার্ড দিয়ে প্রবেশ করতে পারবেন।</p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="text-xs text-gray-500 font-bold block mb-1">অ্যাক্সেস ইমেইল</label>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full bg-slate-55/60 border border-gray-200 text-gray-800 rounded-xl py-2.5 px-4 text-xs focus:ring-1 focus:ring-emerald-800 font-mono"
                />
              </div>

              <div>
                <label className="text-xs text-gray-500 font-bold block mb-1">সিক্রেট পাসওয়ার্ড</label>
                <input
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full bg-slate-55/60 border border-gray-200 text-gray-800 rounded-xl py-2.5 px-4 text-xs focus:ring-1 focus:ring-emerald-800 font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-800 hover:bg-emerald-700 text-white font-bold py-3 rounded-2xl shadow text-xs sm:text-sm cursor-pointer transition-all"
              >
                লগইন সাইনইন করুন
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
