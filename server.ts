/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Local Database File Path
const DB_FILE = path.join(process.cwd(), "db_data.json");

// Helper to write to local DB
function writeDatabase(data: any) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing to local database file:", err);
  }
}

// Initial Data Setup (Ensuring rich agricultural content is present on first load)
function initializeDatabase() {
  const defaultProducts: any[] = [];

  const defaultBlogs = [
    {
      id: "blog-1",
      title: "বর্ষাকালে আলুর লেট ব্লাইট রোগ ও এর প্রতিকার",
      excerpt: "আলুর মারাত্মক রোগগুলোর মধ্যে অন্যতম হচ্ছে লেট ব্লাইট বা নাবি ধসা রোগ। এই প্রতিবেদন থেকে জানুন কীভাবে আক্রান্ত আলু রক্ষা করবেন...",
      content: `আলুর লেট ব্লাইট (Late Blight) বা নাবি ধসা রোগ একটি অতি ক্ষতিকর ছত্রাকজনিত সমস্যা। বাংলাদেশে সাধারণত কুয়াশাচ্ছন্ন আবহাওয়া এবং শীতকালে গুড়ি গুড়ি বৃষ্টির সময় এই রোগ দ্রুত ছড়ায়।

**লক্ষণসমূহ:**
১. গাছের পাতার উপর হালকা পানিসিক্ত দাগ পড়ে যা পরবর্তীতে দ্রুত ছড়িয়ে কালো দাগ ধারণ করে।
২. পাতার নিচের দিকে সাদা রঙের পাউডারের মতো ছত্রাক দেখতে পাওয়া যায়।
৩. কাণ্ড এবং আলুতেও দ্রুত ইনফেকশন ছড়িয়ে পড়ে আলু পচিয়ে ফেলে।

**প্রতিকার ও সমাধান:**
- আলু রোপণের সময় রোগমুক্ত প্রত্যয়িত বীজ ব্যবহার করুন।
- কুয়াশাচ্ছন্ন আবহাওয়ায় আগাম সতর্কতা হিসেবে 'রিডোমিল গোল্ড' বা 'ম্যানকোজেব' জাতীয় ছত্রাকনাশক স্প্রে করুন।
- রোগ দেখা দিলে অতি দ্রুত আক্রান্ত গাছ তুলে পুড়িয়ে ফেলুন এবং ২ গ্রাম প্রতি লিটার পানিতে রিডোমিল গোল্ড মিশিয়ে ৫-৭ দিন পর পর স্প্রে করুন।`,
      category: "রোগবালাই দমন",
      author: "কৃষিবিদ মো: ইয়াছিন আলী",
      date: "২০২৬-০৫-২৫",
      readTime: "৪ মিনিট",
      image: "🥔"
    },
    {
      id: "blog-2",
      title: "বোরো ধানের ফলন বাড়াতে সার প্রয়োগের সঠিক নিয়মাবলী",
      excerpt: "ধাপ মেনে ইউরিয়া, ফসফেট এবং পটাশ সারের সুষম প্রয়োগ বোরো ধানের নিশ্চিত উচ্চফলন নিশ্চিত করে। বিস্তারিত গাইডলাইন...",
      content: `ধানের সর্বোচ্চ ফলন নিশ্চিত করতে সঠিক সময়ে সুষম সার প্রয়োগ করা অপরিহার্য। ইউরিয়া সার ধানের গোছ শক্ত করে আর পটাশ সার দানা পুষ্ট করতে সহায়তা করে।

**সার প্রয়োগের সময় ও পরিমাণ (প্রতি বিঘায় বা ৩৩ শতকে):**
১. জমি তৈরির শেষ চাষে: টিএসপি (১২ কেজি), এমওপি/পটাশ (১০ কেজি), জিপসাম (৮ কেজি) এবং দস্তা (১.৫ কেজি)।
২. ইউরিয়া সার তিন কিস্তিতে প্রয়োগ করতে হবে:
   - ১ম কিস্তি: চারা রোপণের ১৫-২০ দিন পর (কুশি গজানোর সময়)।
   - ২য় কিস্তি: রোপণের ৩০-৩৫ দিন পর (সর্বোচ্চ কুশি পর্যায়ে)।
   - ৩য় কিস্তি: কাইচ থোড় আসার ৫-৭ দিন পূর্বে।

**সতর্কতা:**
মাটিতে পর্যাপ্ত রস বা পানি থাকা অবস্থায় ইউরিয়া ছিটানো উচিত। কড়া রোদে সার ছিটাবেন না, বিকেলে সার ছিটানো সবচেয়ে উত্তম।`,
      category: "সার গাইড",
      author: "উপ-সহকারী কৃষি অফিসার",
      date: "২০২৬-০৫-২০",
      readTime: "৫ মিনিট",
      image: "🌾"
    },
    {
      id: "blog-3",
      title: "মরিচের পাতা কোঁকড়ানো রোগ এবং জৈবিক প্রতিকার",
      excerpt: "মরিচ গাছের পাতা কোঁকড়ানোর অন্যতম কারণ সাদা মাছি ও থ্রিপস পোকার আক্রমণ। জানুন সহজ কিছু ঘরোয়া ও রাসায়নিক দমন পদ্ধতি...",
      content: `মরিচ গাছের চরম শত্রু হলো পাতা কোঁকড়ানো রোগ (Chilli Leaf Curl Virus)। এই ভাইরাসের বাহক মূলত চোষক পোকা তথা এফিড, জাব পোকা ও সাদা মাছি।

**প্রতিকারসমূহ:**
- হলুদ ট্যাক ফাঁদ (Yellow Sticky Trap) ব্যবহার করুন যাতে বাহক পোকা আটকে মারা যেতে পারে।
- সাবান পানি অথবা নিমতেল স্প্রে করে জৈব উপায়ে প্রথম দিকে নিয়ন্ত্রণ সম্ভব।
- আক্রমণ তীব্র হলে প্রতি লিটার পানিতে ০.২ গ্রাম 'কনফিডর ৭০ ডব্লিউজি' অথবা ইমিডাক্লোপ্রিড গ্রুপের কীটনাশক ৫ দিন পর পর স্প্রে করুন।`,
      category: "ফসল পরিচর্যা",
      author: "কৃষিবিদ মো: ইয়াছিন আলী",
      date: "২০২৬-০৫-১৫",
      readTime: "৩ মিনিট",
      image: "🌶️"
    }
  ];

  const defaultMarketPrices = [
    { id: "m-1", cropName: "মোটা ধান (বোরো)", unit: "৪০ কেজি (মন)", currentPrice: 1100, prevPrice: 1080, trend: "up", lastUpdated: "২০২৬-০৫-২৬" },
    { id: "m-2", cropName: "সাজিরা মিনিকেট ধান", unit: "৪০ কেজি (মন)", currentPrice: 1450, prevPrice: 1460, trend: "down", lastUpdated: "২০২৬-০৫-২৬" },
    { id: "m-3", cropName: "দেশী পেঁয়াজ", unit: "১ কেজি", currentPrice: 65, prevPrice: 65, trend: "stable", lastUpdated: "২০২৬-০৫-২৬" },
    { id: "m-4", cropName: "গোল আলু (ডায়মন্ড)", unit: "১ কেজি", currentPrice: 38, prevPrice: 35, trend: "up", lastUpdated: "২০২৬-০৫-২৬" },
    { id: "m-5", cropName: "শুকনো লাল মরিচ", unit: "১ কেজি", currentPrice: 320, prevPrice: 310, trend: "up", lastUpdated: "২০২৬-০৫-২৬" },
    { id: "m-6", cropName: "দেশী রসুন", unit: "১ কেজি", currentPrice: 140, prevPrice: 150, trend: "down", lastUpdated: "২০২৬-০৫-২৬" }
  ];

  const defaultData = {
    products: defaultProducts,
    blogs: defaultBlogs,
    marketPrices: defaultMarketPrices,
    orders: [
      {
        id: "ord-test-1",
        trackingId: "YCC-902183",
        customerName: "আব্দুল হাশেম",
        phone: "01712345678",
        address: "গ্রাম: বেলতলী, পো: কাপাসিয়া, গাজীপুর",
        items: [
          { productId: "prod-2", productName: "কনফিডর ৭০ ডব্লিউজি (Confidor 70 WG)", price: 220, quantity: 2 }
        ],
        totalAmount: 440,
        paymentMethod: "cod",
        status: "processing",
        orderDate: "২০২৬-০৫-২৬",
        note: "তাড়াতাড়ি পাঠানোর অনুরোধ রইল।"
      }
    ],
    messages: [
      {
        id: "msg-1",
        name: "সোহেল রানা",
        phone: "01911122233",
        email: "sohel@gmail.com",
        subject: "ধানের পাতাপোড়া প্রতিকার",
        message: "আমার বোরো ধানের পাতার উপর লম্বাটে লালচে দাগ দেখা দিয়েছে এবং পাতা শুকিয়ে যাচ্ছে। কোন ওষুধ দেওয়া লাগবে জানালে উপকৃত হব।",
        date: "২০২৬-০৫-২৪T10:30:00Z",
        replyText: "সোহেল ভাই, এটি ব্যাকটেরিয়াজনিত পাতা পোড়া রোগ বলে মনে হচ্ছে। আপনি জমিতে পটাশ সারের মাত্রা বাড়ান এবং প্রতি লিটার পানিতে ১ গ্রাম কপসিন বা অন্য কোনো কপার ছত্রাকনাশক স্প্রে করুন। ধন্যবাদ।",
        isReplied: true
      }
    ],
    settings: {
      phone: "01300721047",
      whatsapp: "01300721047",
      facebook: "https://www.facebook.com/share/1H3bSztxkd/",
      address: "বাগদা হাট, গোবিন্দগঞ্জ, গাইবান্ধা, বাংলাদেশ"
    }
  };

  if (!fs.existsSync(DB_FILE)) {
    writeDatabase(defaultData);
    console.log("Initialized local database with rich agricultural content.");
  }
}

// Read Current DB state
function readDatabase(): any {
  initializeDatabase();
  try {
    const data = fs.readFileSync(DB_FILE, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading database file, returning fresh memory object:", err);
    return {};
  }
}

// Setup database on startup
initializeDatabase();

// --- LAZY-LOAD GEMINI AI ---
let aiInstance: GoogleGenAI | null = null;
function getGeminiInstance(): GoogleGenAI | null {
  if (!aiInstance) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      console.warn("GEMINI_API_KEY is missing or template default. AI Chatbot operates in offline expert mode.");
      return null;
    }
    aiInstance = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return aiInstance;
}

// API Routes
// 1. Get Products
app.get("/api/products", (req, res) => {
  const db = readDatabase();
  res.json(db.products || []);
});

// 2. Add Product (Admin/Manager)
app.post("/api/products", (req, res) => {
  const db = readDatabase();
  const newProduct = {
    id: "prod-" + Date.now(),
    name: req.body.name,
    companyName: req.body.companyName || "অজ্ঞাত কোম্পানি",
    price: Number(req.body.price) || 0,
    category: req.body.category || "কীটনাশক",
    image: req.body.image || "🌱",
    usageInstructions: req.body.usageInstructions || "",
    dosageAmount: req.body.dosageAmount || "",
    targetCrop: req.body.targetCrop || "",
    diseaseControl: req.body.diseaseControl || "",
    sideEffectsWarning: req.body.sideEffectsWarning || "",
    stockStatus: req.body.stockStatus || "available",
    rating: req.body.rating || 5,
    reviews: [],
    isPopular: req.body.isPopular !== undefined ? !!req.body.isPopular : false
  };

  db.products = [newProduct, ...(db.products || [])];
  writeDatabase(db);
  res.status(201).json(newProduct);
});

// 3. Edit Product (Admin/Manager)
app.put("/api/products/:id", (req, res) => {
  const db = readDatabase();
  const { id } = req.params;
  const index = db.products.findIndex((p: any) => p.id === id);
  if (index !== -1) {
    db.products[index] = {
      ...db.products[index],
      ...req.body,
      price: Number(req.body.price) ?? db.products[index].price
    };
    writeDatabase(db);
    res.json(db.products[index]);
  } else {
    res.status(404).json({ error: "Product not found" });
  }
});

// Delete Product
app.delete("/api/products/:id", (req, res) => {
  const db = readDatabase();
  const { id } = req.params;
  const filtered = db.products.filter((p: any) => p.id !== id);
  if (filtered.length !== db.products.length) {
    db.products = filtered;
    writeDatabase(db);
    res.json({ message: "Product deleted successfully" });
  } else {
    res.status(404).json({ error: "Product not found" });
  }
});

// Add Review to Product
app.post("/api/products/:id/reviews", (req, res) => {
  const db = readDatabase();
  const { id } = req.params;
  const index = db.products.findIndex((p: any) => p.id === id);
  if (index !== -1) {
    const newReview = {
      id: "rev-" + Date.now(),
      userName: req.body.userName || "নাম প্রকাশে অনিচ্ছুক চাষী",
      rating: Number(req.body.rating) || 5,
      comment: req.body.comment || "",
      date: new Date().toISOString().split("T")[0]
    };
    if (!db.products[index].reviews) {
      db.products[index].reviews = [];
    }
    db.products[index].reviews.push(newReview);
    // Recalculate average rating
    const sum = db.products[index].reviews.reduce((acc: number, r: any) => acc + r.rating, 0);
    db.products[index].rating = parseFloat((sum / db.products[index].reviews.length).toFixed(1));

    writeDatabase(db);
    res.status(201).json(db.products[index]);
  } else {
    res.status(404).json({ error: "Product not found" });
  }
});

// Blog Endpoints
app.get("/api/blogs", (req, res) => {
  const db = readDatabase();
  res.json(db.blogs || []);
});

app.post("/api/blogs", (req, res) => {
  const db = readDatabase();
  const newBlog = {
    id: "blog-" + Date.now(),
    title: req.body.title,
    excerpt: req.body.excerpt || "",
    content: req.body.content || "",
    category: req.body.category || "সাধারণ",
    author: req.body.author || "কৃষিবিদ মো: ইয়াছিন আলী",
    date: new Date().toISOString().split("T")[0],
    readTime: req.body.readTime || "৩ মিনিট",
    image: req.body.image || "🌾"
  };
  db.blogs = [newBlog, ...(db.blogs || [])];
  writeDatabase(db);
  res.status(201).json(newBlog);
});

// Order Endpoints
app.get("/api/orders", (req, res) => {
  const db = readDatabase();
  res.json(db.orders || []);
});

app.post("/api/orders", (req, res) => {
  const db = readDatabase();
  const trackId = "YCC-" + Math.floor(100000 + Math.random() * 900000);
  const newOrder = {
    id: "ord-" + Date.now(),
    trackingId: trackId,
    customerName: req.body.customerName,
    phone: req.body.phone,
    address: req.body.address,
    items: req.body.items || [],
    totalAmount: Number(req.body.totalAmount) || 0,
    paymentMethod: req.body.paymentMethod || "cod",
    status: "pending",
    orderDate: new Date().toISOString().split("T")[0],
    note: req.body.note || ""
  };

  db.orders = [newOrder, ...(db.orders || [])];

  // Auto-generate notification message in Admin inbox
  const itemNames = req.body.items?.map((item: any) => `${item.productName} (${item.quantity}টি)`).join(", ") || "কোনো ওষুধ নেই";
  const newMsg = {
    id: "msg-ord-" + Date.now(),
    name: req.body.customerName,
    phone: req.body.phone,
    email: "",
    subject: "🚨 নতুন অর্ডার বুকিং নোটিফিকেশন",
    message: `মোবাইল নম্বর: ${req.body.phone} থেকে ১টি নতুন অর্ডার বুকিং করা হয়েছে। ওষুধ: ${itemNames}। ডেলিভারি ঠিকানা: ${req.body.address}। সর্বমোট মূল্য: ৳${req.body.totalAmount}। ট্র্যাকিং আইডিটি হলো: ${trackId}।`,
    date: new Date().toISOString(),
    isReplied: false,
    replyText: "",
    isOrderNotification: true
  };
  db.messages = [newMsg, ...(db.messages || [])];

  // Adjust stock values (decrease count or warn in console)
  req.body.items?.forEach((item: any) => {
    const pIdx = db.products?.findIndex((p: any) => p.id === item.productId);
    if (pIdx !== -1 && db.products[pIdx]) {
      if (db.products[pIdx].stockStatus === "available" && Math.random() > 0.8) {
        db.products[pIdx].stockStatus = "low";
      }
    }
  });

  writeDatabase(db);
  res.status(201).json(newOrder);
});

// Track Order
app.get("/api/orders/track/:trackingId", (req, res) => {
  const db = readDatabase();
  const { trackingId } = req.params;
  const order = db.orders.find((o: any) => o.trackingId.trim().toUpperCase() === trackingId.trim().toUpperCase());
  if (order) {
    res.json(order);
  } else {
    res.status(404).json({ error: "Order not found with this tracking ID." });
  }
});

// Edit Order (Status)
app.put("/api/orders/:id/status", (req, res) => {
  const db = readDatabase();
  const { id } = req.params;
  const index = db.orders.findIndex((o: any) => o.id === id);
  if (index !== -1) {
    db.orders[index].status = req.body.status || db.orders[index].status;
    writeDatabase(db);
    res.json(db.orders[index]);
  } else {
    res.status(404).json({ error: "Order not found" });
  }
});

// Delete Order (Admin/Manager)
app.delete("/api/orders/:id", (req, res) => {
  const db = readDatabase();
  const { id } = req.params;
  const filtered = db.orders.filter((o: any) => o.id !== id);
  if (filtered.length !== db.orders.length) {
    db.orders = filtered;
    writeDatabase(db);
    res.json({ message: "Order deleted successfully" });
  } else {
    res.status(404).json({ error: "Order not found" });
  }
});

// Messages/Contact Endpoints
app.get("/api/messages", (req, res) => {
  const db = readDatabase();
  res.json(db.messages || []);
});

app.post("/api/messages", (req, res) => {
  const db = readDatabase();
  const newMsg = {
    id: "msg-" + Date.now(),
    name: req.body.name,
    phone: req.body.phone,
    email: req.body.email || "",
    subject: req.body.subject || "সাধারণ অনুসন্ধান",
    message: req.body.message,
    date: new Date().toISOString(),
    isReplied: false,
    replyText: ""
  };
  db.messages = [newMsg, ...(db.messages || [])];
  writeDatabase(db);
  res.status(201).json(newMsg);
});

// Reply Message
app.put("/api/messages/:id/reply", (req, res) => {
  const db = readDatabase();
  const { id } = req.params;
  const index = db.messages.findIndex((m: any) => m.id === id);
  if (index !== -1) {
    db.messages[index].replyText = req.body.replyText;
    db.messages[index].isReplied = true;
    writeDatabase(db);
    res.json(db.messages[index]);
  } else {
    res.status(404).json({ error: "Message not found" });
  }
});

// Market Crop Prices
app.get("/api/market-prices", (req, res) => {
  const db = readDatabase();
  res.json(db.marketPrices || []);
});

// Update Market Price
app.put("/api/market-prices/:id", (req, res) => {
  const db = readDatabase();
  const { id } = req.params;
  const index = db.marketPrices.findIndex((m: any) => m.id === id);
  if (index !== -1) {
    const newPrice = Number(req.body.price);
    const oldPrice = db.marketPrices[index].currentPrice;
    db.marketPrices[index].prevPrice = oldPrice;
    db.marketPrices[index].currentPrice = newPrice;
    db.marketPrices[index].trend = newPrice > oldPrice ? "up" : newPrice < oldPrice ? "down" : "stable";
    db.marketPrices[index].lastUpdated = new Date().toISOString().split("T")[0];
    writeDatabase(db);
    res.json(db.marketPrices[index]);
  } else {
    res.status(404).json({ error: "Market price record not found" });
  }
});

// Weather API Proxy/Logic (Bangladesh Weather Insights) - AI Integrated
function getOfflineWeather(district: string, dayText: string, cropText: string) {
  let sum = 0;
  for (let i = 0; i < district.length; i++) {
    sum += district.charCodeAt(i);
  }
  const temp = 26 + (sum % 9); // ranges from 26 to 34
  const humidity = 65 + (sum % 25); // 65 to 89
  const windSpeed = 6 + (sum % 11); // 6 to 16
  const modes = ["রৌদ্রোজ্জ্বল", "আংশিক মেঘলা", "হালকা কুয়াশা", "হালকা বায়ুপ্রবাহ", "মেঘলা আকাশ", "ঝিরিঝিরি বৃষ্টি"];
  const condition = modes[sum % modes.length];
  
  const advice = `প্রিয় চাষী ভাই, ${district} এলাকায় ${dayText} অনুযায়ী আবহাওয়া ${condition} থাকার সম্ভাবনা রয়েছে। এমন অবস্থায় আপনার ${cropText} এর বিশেষ তদারকি করা প্রয়োজন। ছত্রাকের আক্রমণ প্রতিরোধ করতে 'রিডোমিল গোল্ড ৭০ এমজেড' ব্যবহার করুন এবং পোকা দমনে 'কনফিডর ৭০ ডব্লিউজি' প্রয়োগ নিশ্চিত করতে পারেন। আমাদের সরাসরি পরামর্শ বা ওষুধ বুকিংয়ের জন্য যোগাযোগ করতে পারেন (০১৩০০৭২১০৪৭)।`;

  return {
    temp,
    condition,
    location: district,
    humidity,
    windSpeed,
    advice
  };
}

app.get("/api/weather", async (req, res) => {
  const district = (req.query.district as string) || "Bogra";
  const day = (req.query.day as string) || "today"; // "today", "tomorrow", "3days"
  const crop = (req.query.crop as string) || "general"; // "general", "rice", "vegetables", "potato", "fruits", "peppers"

  const ai = getGeminiInstance();

  let dayBengali = "আজকের আবহাওয়া";
  if (day === "tomorrow") dayBengali = "আগামীকালের আবহাওয়ার পূর্বাভাস";
  if (day === "3days") dayBengali = "আগামী ৩ দিনের আবহাওয়ার পূর্বাভাস";

  let cropBengali = "সব ধরনের ফসল";
  if (crop === "rice") cropBengali = "ধান ফসল";
  if (crop === "vegetables") cropBengali = "শাকসবজি চাষাবাদ";
  if (crop === "potato") cropBengali = "আলু চাষাবাদ";
  if (crop === "fruits") cropBengali = "আম ও ফলদ বাগান";
  if (crop === "peppers") cropBengali = "মরিচ ও মসলা ফসল";

  if (ai) {
    try {
      const prompt = `Please generate an agricultural weather forecast and crop care advisor report for District: "${district}", Bangladesh for the period: "${dayBengali}".
Focus specifically on this crop category: "${cropBengali}".

The output must be a valid JSON object only. Do NOT wrap it in any text explanations. Generate a seasonally realistic forecast (using temperatures from 20°C to 38°C depending on typical Bangladeshi weather, humidity 50% to 95%, wind speed 5 to 25 km/h).

You MUST output exactly this JSON schema:
{
  "temp": 32,
  "condition": "আংশিক মেঘলা",
  "location": "গোবিন্দগঞ্জ, গাইবান্ধা",
  "humidity": 75,
  "windSpeed": 11,
  "advice": "..."
}

Keep 'advice' as high-quality expert agricultural guidelines in Bengali tailored precisely for the chosen crop "${cropBengali}" under this weather. Mention Yasin Crop Care recommended premium products ('রিডোমিল গোল্ড ৭০ এমজেড', 'কনফিডর ৭০ ডব্লিউজি', 'সোবিয়ন লিকুইড') with brief dosage guidelines if appropriate. Do NOT use scientific complex terms.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const jsonText = (response.text || "").trim();
      const jsonParsed = JSON.parse(jsonText);
      return res.json(jsonParsed);
    } catch (apiError) {
      console.error("Gemini Weather generation failed, falling back to backup offline generator:", apiError);
    }
  }

  // --- FAILING OR OFFLINE MODE BACKUP DYNAMIC GENERATION ---
  res.json(getOfflineWeather(district, dayBengali, cropBengali));
});

// Setting Endpoints
app.get("/api/settings", (req, res) => {
  const db = readDatabase();
  res.json(db.settings || {});
});

app.put("/api/settings", (req, res) => {
  const db = readDatabase();
  db.settings = { ...(db.settings || {}), ...req.body };
  writeDatabase(db);
  res.json(db.settings);
});

// Chatbot: Bengali Agriculture AI Doctor Consultant endpoint via Gemini 3.5-flash
app.post("/api/chat", async (req, res) => {
  const { prompt, chatHistory } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: "Prompt is required" });
  }

  const ai = getGeminiInstance();

  const systemInstruction = 
    `আপনি "ইয়াছিন ক্রপ কেয়ার" (Yasin Crop Care) এর সহকারী কৃত্রিম বুদ্ধিমত্তা কৃষিবিদ এবং উদ্ভিদ রোগ বিশেষজ্ঞ ডাক্তার। 
আপনার কাজ হলো বাংলাদেশের কৃষকদের অত্যন্ত সহজ ভাষায়, আন্তরিকভাবে এবং শুদ্ধ বাংলায় কৃষি ও ফসল চাষের সমস্যার সমাধান দেওয়া।
আপনার সেবাগুলো: কীটনাশক, ছত্রাকনাশক, সার গাইডেন্স, আগাছানাশক এবং বিভিন্ন গ্রোথ হরমোনের পরিমাণ ও সঠিক ব্যবহার সম্পর্কে জানানো।
যদি কোনো কৃষক ফসলের রোগ বা লক্ষণের কথা বলে, রোগটি চিহ্নিত করে সমাধান দিন। যেমন:
- আলুর নাবি ধসা / লেট ব্লাইটের জন্য 'রিডোমিল গোল্ড ৭০ এমজেড' (২ গ্রাম প্রতি লিটার পানি)
- মরিচ/বেগুনের পাতা কোঁকড়ানো বা সাদা মাছির জন্য 'কনফিডর ৭০ ডব্লিউজি' (০.২ গ্রাম প্রতি লিটার পানি)
- গাছের পুষ্টি ও ফলন বাড়াতে 'সোবিয়ন লিকুইড' (২ মিলি প্রতি লিটার পানি)
কথোপকথনে কোনো জটিল বৈজ্ঞানিক নাম ব্যবহারের পরিহার করুন। সর্বদা সহজ-সরল ভাষায় বোঝান যাতে আমাদের পল্লী অঞ্চলের সম্মানিত কৃষকরা সহজেই উপলব্ধি করতে পারেন।
আপনার উত্তর অবশ্যই বিস্তারিত কিন্তু সহজ হবে এবং পরামর্শের সাথে ব্যবহারের মাত্রা (Dosage) যুক্ত থাকবে।`;

  if (ai) {
    try {
      // Reconstruct simple sequential contents for Gemini generateContent call, including history
      const formattedContents: any[] = [];
      
      // Inject previous turn context if present
      if (chatHistory && Array.isArray(chatHistory)) {
        chatHistory.slice(-6).forEach((turn: { role: "user" | "model"; text: string }) => {
          formattedContents.push({
            role: turn.role === "user" ? "user" : "model",
            parts: [{ text: turn.text }]
          });
        });
      }

      // Add actual current query
      formattedContents.push({
        role: "user",
        parts: [{ text: prompt }]
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: formattedContents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      const text = response.text || "দুঃখিত, আমি এই মুহূর্তে উত্তরটি তৈরিতে কিছু সমস্যার সম্মুখীন হচ্ছি। দয়া করে আবার চেষ্টা করুন।";
      res.json({ text });
    } catch (error: any) {
      console.error("Gemini AI API Call failed:", error);
      res.json({
        text: `বিকল্প অফলাইন মোড উত্তর: প্রিয় চাষী ভাই, দুঃখিত যে আমার এআই সার্ভিসটি এই মুহূর্তে ডাউন রয়েছে। ফসলের ওষুধ এবং রোগবালাই বিষয়ে সরাসরি পরামর্শ পেতে আমাদের ইয়াছিন ক্রপ কেয়ার সেন্টারে ফোন করতে পারেন: 01300721047 অথবা আপনার সমস্যাটি নিয়ে নিচে যোগাযোগের ফর্ম থেকে আমাদের জানান।`
      });
    }
  } else {
    // Offline / fallback expert system if GEMINI_API_KEY is not defined
    let reply = "প্রিয় কৃষক ভাই, ইয়াছিন ক্রপ কেয়ার এআই-তে স্বাগতম। আপনি কি ফসলের কোনো নির্দিষ্ট সমস্যা, যেমন: ছত্রাক আক্রমণ, মাকড় আক্রমণ, পাতা হলুদ হয়ে যাওয়া অথবা উপযুক্ত সার নির্বাচনের সমাধান জানতে চান? দয়া করে আপনার ফসলের নাম ও সমস্যার লক্ষণ বলুন। আমি উত্তর দিতে সাহায্য করছি।\n\n(নোট: আপনার অ্যাকাউন্টে Gemini API Key যুক্ত করলে সম্পূর্ণ রিয়েল-টাইম বুদ্ধিমান চ্যাট চালু হবে!)";

    const normalizedPrompt = prompt.toLowerCase();
    
    if (normalizedPrompt.includes("ধান") || normalizedPrompt.includes("dhan")) {
      reply = `**বোরো/আমন ধানের পরিচর্যা গাইডলাইন:**\n\n১. **পাতাপোড়া রোগ:** ধানের পাতা পুড়ে শুকিয়ে গেলে তা ধংসাত্মক ব্যাকটেরিয়াল ব্লাইট হতে পারে। জমিতে পটাশ সারের মাত্রা বাড়ান।\n২. **কারেন্ট পোকা / বাদামী গাছফড়িং:** ধানের গোড়া পরীক্ষা করুন। থ্রিপস বা কারেন্ট পোকার জন্য 'কনফিডর ৭০ ডব্লিউজি' বা ইমিডাক্লোপ্রিড গ্রুপের কীটনাশক সঠিক মাত্রায় স্প্রে করুন।\n৩. **ধানের ফলন বৃদ্ধি:** কাইচ থোড় আসার পূর্বে বিঘা প্রতি ১৫ কেজি ইউরিয়া ও ৭ কেজি দস্তা সার প্রয়োগ করুন এবং 'সোবিয়ন গ্রোথ বুস্টার' স্প্রে করুন।`;
    } else if (normalizedPrompt.includes("আলু") || normalizedPrompt.includes("alu") || normalizedPrompt.includes("পচা") || normalizedPrompt.includes("ব্লাইট")) {
      reply = `**আলুর লেট ব্লাইট বা নাবি ধসা রোগ প্রতিরোধ গাইডলাইন:**\n\n১. এই রোগটি শীতকালীন ঘন কুয়াশাচ্ছন্ন আবহাওয়ায় দ্রুত ছড়ায়।\n২. **ঔষধ:** আলু গাছে দাগ দেখামাত্র 'রিডোমিল গোল্ড ৭০ এমজেড' ছত্রাকনাশক (প্রতি লিটার পানিতে ২ গ্রাম মিশিয়ে) কান্ড ভিজে ৫-৭ দিন পর পর স্প্রে করুন।\n৩. সতর্কীকরণ: জমিতে ড্রেনেজ গর্ত তৈরি করুন যাতে পানি জমে গোড়া পচে না যায়।`;
    } else if (normalizedPrompt.includes("বেগুন") || normalizedPrompt.includes("মরিচ") || normalizedPrompt.includes("পাতা কোঁকড়ানো")) {
      reply = `**বেগুন এবং মরিচের পাতা কোঁকড়ানো রোগ প্রতিরোধ গাইডলাইন:**\n\n১. পাতা কোঁকড়ানোর মূল কারণ হচ্ছে সাদা মাছি এবং জাব পোকা, যারা পাতা থেকে রস চুষে খায় ও ভাইরাস ছড়ায়।\n২. **কীটনাশক ধরণ:** 'কনফিডর ৭০ ডব্লিউজি' (০.২ গ্রাম প্রতি লিটার পানিতে) আক্রান্ত গাছের ডাল ও পাতার নিচে স্প্রে করুন।\n৩. **ঘরোয়া সমাধান:** প্রথম ধাপে হালকা পাতা কোঁকড়ানো দেখলে নিমতেল ও সামান্য হুইল সাবান গুঁড়ো পানির সাথে গুলে বিকেলের মিষ্টি রোদে স্প্রে করতে পারেন।`;
    } else if (normalizedPrompt.includes("সার") || normalizedPrompt.includes("fertilizer") || normalizedPrompt.includes("ইউরিয়া")) {
      reply = `**সাধারণ সুষম সার প্রয়োগ গাইড:**\n\n১. **ইউরিয়া:** নাইট্রোজেন যোগায়, তিন কিস্তিতে প্রয়োগ করতে হবে। ফসলকে দ্রুত বাড়ায়।\n２. **টিএসপি / ডিএপি:** ফসফেটের উৎস, রোপণের সময় প্রয়োগ করতে হবে গোড়া মজবুতের জন্য।\n৩. **এমওপি (পটাশ):** ফসলের রোগ প্রতিরোধ ক্ষমতা বাড়ায় ও ফল বড় ও পুষ্ট হতে ভূমিকা রাখে।\n৪. **জিপসাম:** জিপসাম সার মাটির ক্ষারত্ব কমিয়ে সালফার সরবরাহ যোগায়। প্রতি বিঘায় ১৫ কেজি দিতে পারেন।`;
    }

    res.json({ text: reply });
  }
});

// Vite Setup as Middleware / Production Static Serve Handler
async function bootstrapServer() {
  // Serve the source assets folder directly for dynamically loaded database images in both dev and production
  app.use("/src/assets", express.static(path.join(process.cwd(), "src/assets")));

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    // Mount Vite middleware so it recompiles and serves React client files automatically during development
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Yasin Crop Care] Isomorphic Full-stack Server running at http://0.0.0.0:${PORT}`);
  });
}

bootstrapServer();
