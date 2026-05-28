/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// User roles definition
export type UserRole = "admin" | "manager" | "user";

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  password?: string; // only handled securely backend
  wishlist?: string[]; // product IDs
}

export interface Product {
  id: string;
  name: string; // Bengali name
  englishName?: string;
  companyName: string;
  price: number;
  category: "কীটনাশক" | "ছত্রাকনাশক" | "সার" | "আগাছানাশক" | "বীজ" | "গ্রোথ বুস্টার";
  image: string; // URL / stock illustration
  usageInstructions: string; // Bengali
  dosageAmount: string; // e.g. "২ মিলি প্রতি লিটার পানিতে"
  targetCrop: string; // e.g. "ধান, আলু, টমেটো"
  diseaseControl: string; // Diseases controlled
  sideEffectsWarning: string;
  stockStatus: "available" | "low" | "out";
  rating?: number;
  reviews?: Review[];
  isPopular?: boolean;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Order {
  id: string;
  trackingId: string;
  customerName: string;
  phone: string;
  address: string;
  items: {
    productId: string;
    productName: string;
    price: number;
    quantity: number;
  }[];
  totalAmount: number;
  paymentMethod: "cod" | "whatsapp";
  status: "pending" | "processing" | "delivered" | "cancelled";
  orderDate: string;
  note?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  email?: string;
  subject: string;
  message: string;
  date: string;
  replyText?: string;
  isReplied?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
}

export interface MarketPrice {
  id: string;
  cropName: string; // e.g. "মোটা ধান"
  unit: string; // e.g. "৪০ কেজি (মন)"
  currentPrice: number; // in BDT
  prevPrice: number;
  trend: "up" | "down" | "stable";
  lastUpdated: string;
}

export interface WeatherInfo {
  temp: number;
  condition: string;
  location: string;
  humidity: number;
  windSpeed: number;
  advice: string;
}

export interface SiteSettings {
  siteName: string;
  heroTitle: string;
  heroSubtitle: string;
  noticeText: string;
  phone: string;
  whatsapp: string;
  facebook: string;
  address: string;
  deliveryCharge: number;
}

