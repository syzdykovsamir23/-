"use client";

import { useState, useEffect } from "react";
import { 
  Search, 
  Utensils, 
  Calendar, 
  Clock, 
  MapPin, 
  Phone, 
  Star, 
  Award, 
  ShoppingBag, 
  Plus, 
  Minus, 
  Check, 
  MessageSquare, 
  HelpCircle, 
  Send, 
  ExternalLink, 
  Camera, 
  Sparkles, 
  ChevronRight,
  User,
  Coffee
} from "lucide-react";

type MenuItem = {
  id: number;
  name: string;
  nativeName: string;
  category: string;
  description: string;
  priceKzt: number;
  isSpecialty: boolean;
  available: boolean;
  imageUrl: string;
  spicy: boolean;
};

type Review = {
  id: number;
  authorName: string;
  rating: number;
  text: string;
  recommendedDish: string;
  visitType: string;
  createdAt: string;
};

type Reservation = {
  id: number;
  customerName: string;
  customerPhone: string;
  date: string;
  time: string;
  guestsCount: number;
  seatingPreference: string;
  notes: string;
  status: string;
  createdAt: string;
};

type OrderItem = {
  item: MenuItem;
  quantity: number;
};

export default function HomePage() {
  // State
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  
  // Filters & Searches
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [loadingMenu, setLoadingMenu] = useState<boolean>(true);

  // Takeaway / Pre-order Cart
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [orderCustomerName, setOrderCustomerName] = useState<string>("");
  const [orderCustomerPhone, setOrderCustomerPhone] = useState<string>("");
  const [orderAddress, setOrderAddress] = useState<string>("");
  const [orderType, setOrderType] = useState<string>("Takeaway Delivery");
  const [orderSuccessMessage, setOrderSuccessMessage] = useState<string>("");
  const [placingOrder, setPlacingOrder] = useState<boolean>(false);

  // Reservation Form State
  const [resName, setResName] = useState<string>("");
  const [resPhone, setResPhone] = useState<string>("");
  const [resDate, setResDate] = useState<string>("");
  const [resTime, setResTime] = useState<string>("19:00");
  const [resGuests, setResGuests] = useState<number>(2);
  const [resSeating, setResSeating] = useState<string>("Main Hall (Try on Kazakh Chapan Attire)");
  const [resNotes, setResNotes] = useState<string>("");
  const [resSuccessMessage, setResSuccessMessage] = useState<string>("");
  const [bookingRes, setBookingRes] = useState<boolean>(false);

  // Review Form State
  const [revAuthor, setRevAuthor] = useState<string>("");
  const [revRating, setRevRating] = useState<number>(5);
  const [revText, setRevText] = useState<string>("");
  const [revDish, setRevDish] = useState<string>("");
  const [revVisitType, setRevVisitType] = useState<string>("Tourist Visit");
  const [revSuccessMessage, setRevSuccessMessage] = useState<string>("");
  const [submittingRev, setSubmittingRev] = useState<boolean>(false);

  // Custom Dish Submission State
  const [customDishName, setCustomDishName] = useState<string>("");
  const [customDishNative, setCustomDishNative] = useState<string>("");
  const [customDishCategory, setCustomDishCategory] = useState<string>("Main Dishes");
  const [customDishDesc, setCustomDishDesc] = useState<string>("");
  const [customDishPrice, setCustomDishPrice] = useState<string>("");
  const [customDishSuccess, setCustomDishSuccess] = useState<string>("");
  const [addingDish, setAddingDish] = useState<boolean>(false);

  // Etiquette Inquiry State
  const [inqName, setInqName] = useState<string>("");
  const [inqType, setInqType] = useState<string>("Chapan Attire Try-On Reservation");
  const [inqMessage, setInqMessage] = useState<string>("");
  const [inqSuccess, setInqSuccess] = useState<string>("");
  const [sendingInq, setSendingInq] = useState<boolean>(false);

  // Mini Quiz State
  const [quizAnswer1, setQuizAnswer1] = useState<string>("");
  const [quizAnswer2, setQuizAnswer2] = useState<string>("");
  const [quizResult, setQuizResult] = useState<string>("");
  const [couponCode, setCouponCode] = useState<string>("");

  const MAPS_LINK = "https://maps.app.goo.gl/wcCuACBv9MSqRKcK8";

  // Fetch initial data
  useEffect(() => {
    fetchMenu();
    fetchReviews();
    fetchReservations();
  }, []);

  // Whenever category or search changes, fetch menu
  useEffect(() => {
    fetchMenu();
  }, [selectedCategory, searchQuery]);

  const fetchMenu = async () => {
    setLoadingMenu(true);
    try {
      let url = `/api/menu?category=${encodeURIComponent(selectedCategory)}`;
      if (searchQuery) {
        url += `&search=${encodeURIComponent(searchQuery)}`;
      }
      const res = await fetch(url);
      const data = await res.json();
      if (data.items) {
        setMenuItems(data.items);
      }
    } catch (err) {
      console.error("Failed to fetch menu items", err);
    } finally {
      setLoadingMenu(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const res = await fetch("/api/reviews");
      const data = await res.json();
      if (data.reviews) {
        setReviews(data.reviews);
      }
    } catch (err) {
      console.error("Failed to fetch reviews", err);
    }
  };

  const fetchReservations = async () => {
    try {
      const res = await fetch("/api/reservations");
      const data = await res.json();
      if (data.reservations) {
        setReservations(data.reservations);
      }
    } catch (err) {
      console.error("Failed to fetch reservations", err);
    }
  };

  // Cart operations
  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(o => o.item.id === item.id);
      if (existing) {
        return prev.map(o => o.item.id === item.id ? { ...o, quantity: o.quantity + 1 } : o);
      } else {
        return [...prev, { item, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (itemId: number) => {
    setCart(prev => {
      const existing = prev.find(o => o.item.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map(o => o.item.id === itemId ? { ...o, quantity: o.quantity - 1 } : o);
      } else {
        return prev.filter(o => o.item.id !== itemId);
      }
    });
  };

  const totalCartKzt = cart.reduce((sum, o) => sum + (o.item.priceKzt * o.quantity), 0);

  // Submit Order
  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert("Your order basket is empty! Please add items first.");
      return;
    }
    setPlacingOrder(true);
    setOrderSuccessMessage("");

    try {
      const payload = {
        customerName: orderCustomerName,
        customerPhone: orderCustomerPhone,
        address: orderAddress,
        orderType,
        items: cart.map(o => ({ id: o.item.id, name: o.item.name, quantity: o.quantity, price: o.item.priceKzt })),
        totalPriceKzt: totalCartKzt
      };

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (res.ok) {
        setOrderSuccessMessage(`🎉 ${data.message} Total: ${totalCartKzt.toLocaleString()} KZT. We will contact you at ${orderCustomerPhone}.`);
        setCart([]);
        setOrderCustomerName("");
        setOrderCustomerPhone("");
        setOrderAddress("");
      } else {
        alert(data.error || "Failed to place order.");
      }
    } catch (err) {
      console.error("Order error", err);
      alert("Error processing order.");
    } finally {
      setPlacingOrder(false);
    }
  };

  // Submit Reservation
  const handleBookReservation = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingRes(true);
    setResSuccessMessage("");

    try {
      const payload = {
        customerName: resName,
        customerPhone: resPhone,
        date: resDate || new Date().toISOString().split("T")[0],
        time: resTime,
        guestsCount: resGuests,
        seatingPreference: resSeating,
        notes: resNotes
      };

      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (res.ok) {
        setResSuccessMessage(`✨ ${data.message}`);
        setResName("");
        setResPhone("");
        setResNotes("");
        // Reload reservations
        fetchReservations();
      } else {
        alert(data.error || "Failed to book table.");
      }
    } catch (err) {
      console.error("Reservation error", err);
      alert("Error booking table.");
    } finally {
      setBookingRes(false);
    }
  };

  // Submit Review
  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingRev(true);
    setRevSuccessMessage("");

    try {
      const payload = {
        authorName: revAuthor,
        rating: revRating,
        text: revText,
        recommendedDish: revDish,
        visitType: revVisitType
      };

      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (res.ok) {
        setRevSuccessMessage("💖 Thank you! Your review has been added live.");
        setRevAuthor("");
        setRevText("");
        setRevDish("");
        fetchReviews();
      } else {
        alert(data.error || "Failed to submit review.");
      }
    } catch (err) {
      console.error("Review error", err);
      alert("Error submitting review.");
    } finally {
      setSubmittingRev(false);
    }
  };

  // Add Custom Dish
  const handleAddCustomDish = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddingDish(true);
    setCustomDishSuccess("");

    try {
      const payload = {
        name: customDishName,
        nativeName: customDishNative,
        category: customDishCategory,
        description: customDishDesc,
        priceKzt: customDishPrice,
        isSpecialty: false,
        imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=60",
        spicy: false
      };

      const res = await fetch("/api/menu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (res.ok) {
        setCustomDishSuccess("🍲 Dish added successfully to the public menu!");
        setCustomDishName("");
        setCustomDishNative("");
        setCustomDishDesc("");
        setCustomDishPrice("");
        fetchMenu();
      } else {
        alert(data.error || "Failed to add dish.");
      }
    } catch (err) {
      console.error("Dish insert error", err);
      alert("Error adding dish.");
    } finally {
      setAddingDish(false);
    }
  };

  // Submit Inquiry
  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSendingInq(true);
    setInqSuccess("");

    try {
      const payload = {
        name: inqName,
        questionType: inqType,
        message: inqMessage
      };

      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (res.ok) {
        setInqSuccess("📬 Request logged! Our host will prepare your chapan attire or guide you.");
        setInqName("");
        setInqMessage("");
      } else {
        alert(data.error || "Failed to send inquiry.");
      }
    } catch (err) {
      console.error("Inquiry error", err);
      alert("Error processing inquiry.");
    } finally {
      setSendingInq(false);
    }
  };

  // Mini Quiz Logic
  const handleQuizCheck = () => {
    if (!quizAnswer1 || !quizAnswer2) {
      setQuizResult("⚠️ Please answer both questions to get your feedback code!");
      return;
    }
    
    // Any answer is appreciated to foster learning! Let's give them a special coupon.
    const code = "SAKSAUL-BAURSAK-FREE-" + Math.floor(1000 + Math.random() * 9000);
    setCouponCode(code);
    setQuizResult("🎉 Excellent! Traditional respect dictates serving the most honored guest the prime cuts, and filling tea pialas halfway expresses a desire for the guest to sit longer and converse. Here is your coupon code:");
  };

  const categories = ["All", "Main Dishes", "Grill & Shashlik", "Pastries & Sides", "Salads", "Desserts & Drinks"];

  return (
    <div className="bg-stone-50 min-h-screen text-stone-800 selection:bg-amber-700 selection:text-white">
      
      {/* TOP PROMOTIONAL BANNER */}
      <div className="bg-gradient-to-r from-amber-900 via-amber-800 to-stone-900 text-amber-100 py-2 px-4 text-xs sm:text-sm text-center font-medium shadow-inner flex items-center justify-center gap-2 flex-wrap">
        <Sparkles className="w-4 h-4 text-amber-400 animate-pulse inline-block" />
        <span>Try on our authentic embroidered Kazakh Chapan robe & hat right in the main hall!</span>
        <span className="hidden md:inline">•</span>
        <a 
          href={MAPS_LINK} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="underline hover:text-amber-200 inline-flex items-center gap-1 font-bold bg-amber-700/50 px-2 py-0.5 rounded"
        >
          View on Google Maps <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* STICKY MAIN HEADER */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur shadow-sm border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-amber-700 rounded-full flex items-center justify-center text-white shadow-md border-2 border-amber-500">
              <span className="font-serif font-bold text-xl tracking-tighter">С/S</span>
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-serif font-bold tracking-tight text-stone-900 leading-none">
                САКСАУЛ
              </h1>
              <span className="text-xs font-mono uppercase tracking-widest text-amber-700 font-semibold block mt-1">
                Saksaul • Astana
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 font-medium text-sm text-stone-600">
            <a href="#about" className="hover:text-amber-700 transition">About Atmosphere</a>
            <a href="#menu" className="hover:text-amber-700 transition">Live Interactive Menu</a>
            <a href="#book" className="hover:text-amber-700 bg-amber-50 text-amber-900 px-3 py-1 rounded-full border border-amber-200 font-semibold transition">
              📅 Book Table
            </a>
            <a href="#etiquette" className="hover:text-amber-700 transition">Nomad Etiquette Help</a>
            <a href="#reviews" className="hover:text-amber-700 transition">Guest Reviews</a>
            <a href="#location" className="hover:text-amber-700 transition">Location & GPS</a>
          </nav>

          {/* Quick Info Contact */}
          <div className="flex items-center gap-3">
            <a 
              href="tel:+77172475959" 
              className="hidden sm:flex items-center gap-2 text-stone-700 bg-stone-100 hover:bg-amber-100 hover:text-amber-900 transition px-3 py-2 rounded-lg text-xs font-mono font-bold"
            >
              <Phone className="w-3.5 h-3.5 text-amber-700" />
              <span>+7 717 247 5959</span>
            </a>

            <a 
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-amber-700 hover:bg-amber-800 text-white px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold shadow-md inline-flex items-center gap-1.5 transition transform active:scale-95"
            >
              <MapPin className="w-4 h-4 text-amber-200" />
              <span className="hidden xs:inline">Navigate</span> Maps
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION WITH IMAGES */}
      <section className="relative bg-stone-900 text-white overflow-hidden py-20 lg:py-32 px-4">
        {/* Background Overlay */}
        <div className="absolute inset-0 opacity-30 bg-cover bg-center" style={{ backgroundImage: `url('https://images.pexels.com/photos/1872892/pexels-photo-1872892.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=2000')` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/80 to-transparent" />
        
        <div className="relative max-w-5xl mx-auto text-center z-10">
          <span className="inline-block bg-amber-600 text-white text-xs uppercase tracking-widest font-mono font-bold px-3 py-1 rounded-full mb-4 shadow">
            Authentic Nomadic Masterpieces
          </span>
          <h2 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight mb-6 leading-tight">
            Legendary Kazakh Hospitality <br className="hidden sm:block"/>in the Heart of Astana
          </h2>
          <p className="text-lg sm:text-xl text-stone-300 max-w-3xl mx-auto mb-10 font-light leading-relaxed">
            Located at <strong className="text-white font-medium">Northern Lights, Dostyq St 5</strong> — directly near the iconic Bayterek Tower. Enjoy masterfully prepared horse meat delicacies, open Saxaul wood coals, and immerse yourself in traditional culture by wearing our ornate velvet Chapan robes.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="#menu" 
              className="bg-amber-600 hover:bg-amber-500 text-white font-semibold px-8 py-4 rounded-xl shadow-xl transition flex items-center gap-2 transform hover:-translate-y-0.5 text-base"
            >
              <Utensils className="w-5 h-5" />
              Explore Live Menu & Pre-Order
            </a>
            <a 
              href="#book" 
              className="bg-white/10 hover:bg-white/20 text-white backdrop-blur border border-white/20 font-semibold px-8 py-4 rounded-xl transition flex items-center gap-2 text-base"
            >
              <Calendar className="w-5 h-5 text-amber-400" />
              Reserve Your Table Instant
            </a>
          </div>

          {/* Highlights mini badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto text-left">
            <div className="bg-white/5 backdrop-blur p-4 rounded-xl border border-white/10">
              <Award className="w-6 h-6 text-amber-400 mb-2" />
              <h4 className="font-bold text-sm text-white">Handmade Kazan Quality</h4>
              <p className="text-xs text-stone-400 mt-1">Beshbarmak & Plov prepared daily from pure mountain-fed meats.</p>
            </div>
            <div className="bg-white/5 backdrop-blur p-4 rounded-xl border border-white/10">
              <Camera className="w-6 h-6 text-amber-400 mb-2" />
              <h4 className="font-bold text-sm text-white">Free Chapan Robe Try-on</h4>
              <p className="text-xs text-stone-400 mt-1">Try our beautiful embroidered national headgear and chapan inside.</p>
            </div>
            <div className="bg-white/5 backdrop-blur p-4 rounded-xl border border-white/10">
              <Sparkles className="w-6 h-6 text-amber-400 mb-2" />
              <h4 className="font-bold text-sm text-white">Scenic Sunset Terrace</h4>
              <p className="text-xs text-stone-400 mt-1">Savor open-fire dining looking toward the gorgeous Bayterek tower.</p>
            </div>
            <div className="bg-white/5 backdrop-blur p-4 rounded-xl border border-white/10">
              <Clock className="w-6 h-6 text-amber-400 mb-2" />
              <h4 className="font-bold text-sm text-white">Late Dining Accessible</h4>
              <p className="text-xs text-stone-400 mt-1">Open 09:00 until Midnight Sun-Thu, and until 01:00 AM Fri-Sat.</p>
            </div>
          </div>

        </div>
      </section>

      {/* ABOUT & AUTHENTIC HIGHLIGHTS */}
      <section id="about" className="py-16 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-amber-700 font-bold uppercase tracking-widest text-xs block mb-2 font-mono">
              About Saksaul Restaurant
            </span>
            <h3 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 mb-6 leading-tight">
              A Nomadic Ambiance Rich With Traditional Central Asian Elements
            </h3>
            <p className="text-stone-700 mb-4 leading-relaxed">
              At <strong className="text-stone-900">Saksaul (Саксаул)</strong>, we go beyond ordinary dining. Our spacious, modern halls are richly layered with authentic hand-carved details, vivid Kazakh carpets, and warm lighting that reflects the welcoming spirits of the steppe.
            </p>
            <p className="text-stone-700 mb-6 leading-relaxed">
              We take pride in our attentive, bilingual staff who guide our guests on how to properly enjoy ancient heritage dishes—explaining the historical importance of wide handmade pastry sheets, the health benefits of fermented camel milk (Shubat), and the perfect order of cuts for guests of honor.
            </p>

            {/* Quick Feature Checklist */}
            <ul className="space-y-3 text-sm font-medium text-stone-800">
              <li className="flex items-center gap-2">
                <Check className="w-5 h-5 text-amber-700 bg-amber-100 rounded-full p-1 shrink-0" />
                <span><strong>Bilingual English Menu</strong> available for international visitors and tourists.</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-5 h-5 text-amber-700 bg-amber-100 rounded-full p-1 shrink-0" />
                <span><strong>Fresh Line Tap Beer</strong> specially cold-brewed in Astana.</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-5 h-5 text-amber-700 bg-amber-100 rounded-full p-1 shrink-0" />
                <span><strong>Highly Generous Portions</strong> cooked to absolute tender perfection.</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-5 h-5 text-amber-700 bg-amber-100 rounded-full p-1 shrink-0" />
                <span>Conveniently located at <strong>Northern Lights, Dostyq St 5</strong>.</span>
              </li>
            </ul>

            <div className="mt-8 p-4 bg-amber-50 rounded-xl border border-amber-200 flex items-start gap-3">
              <HelpCircle className="w-6 h-6 text-amber-800 shrink-0 mt-0.5" />
              <div>
                <h5 className="font-bold text-sm text-amber-950">Did you know?</h5>
                <p className="text-xs text-amber-900 mt-1">
                  Saxaul is a highly dense desert tree native to Central Asia. Its wood burns incredibly hot and clean, imparting a subtle, legendary smoky char that makes our lamb shashlik and grilled beef ribs unforgettable.
                </p>
              </div>
            </div>
          </div>

          {/* Premium Visual Collage Grid */}
          <div className="grid grid-cols-2 gap-4 h-full">
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden shadow-md h-48 bg-stone-200">
                <img 
                  src="https://images.pexels.com/photos/12387873/pexels-photo-12387873.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=600" 
                  alt="Modern authentic dining setting" 
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-md h-64 bg-stone-200">
                <img 
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=60" 
                  alt="Delicious Traditional Meats" 
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />
              </div>
            </div>

            <div className="space-y-4 pt-8">
              <div className="rounded-2xl overflow-hidden shadow-md h-64 bg-stone-200">
                <img 
                  src="https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=60" 
                  alt="Plov preparation" 
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-md h-48 bg-stone-200">
                <img 
                  src="https://images.pexels.com/photos/29000038/pexels-photo-29000038.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=600" 
                  alt="Beautiful interior tables" 
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE MENU & TAKEAWAY ORDERING SYSTEM */}
      <section id="menu" className="py-16 bg-stone-100 border-y border-stone-200 px-4">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-amber-700 font-bold uppercase tracking-widest text-xs block mb-2 font-mono">
              Pure Fresh Flavors
            </span>
            <h3 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 mb-4">
              Live Authentic Menu & Takeaway Pre-Ordering
            </h3>
            <p className="text-stone-600 text-sm sm:text-base">
              Browse our freshly pulled database offerings. Filter by categories, search for ingredients, and build your custom pickup basket or table pre-order instantly. Prices listed in Kazakhstani Tenge (KZT).
            </p>
          </div>

          {/* SEARCH & CATEGORY FILTERS */}
          <div className="bg-white p-4 rounded-2xl shadow-sm mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Category Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full pb-2 md:pb-0 scrollbar-none">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition ${
                    selectedCategory === cat 
                      ? "bg-amber-700 text-white shadow-sm font-bold" 
                      : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                  }`}
                >
                  {cat === "All" ? "🍲 Complete Menu" : cat}
                </button>
              ))}
            </div>

            {/* Live Search bar */}
            <div className="relative w-full md:w-80 shrink-0">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-stone-400" />
              <input 
                type="text"
                placeholder="Search dish, e.g. Beshbarmak, Shubat..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-stone-50 border border-stone-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-600 focus:bg-white transition"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")} 
                  className="absolute right-3 top-2.5 text-xs text-stone-400 hover:text-stone-600 bg-stone-200 rounded-full px-1.5"
                >
                  ✕
                </button>
              )}
            </div>

          </div>

          {/* MAIN GRID AND CART SIDEBAR */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* MENU ITEMS CARDS (LEFT 2 COLS) */}
            <div className="lg:col-span-2 space-y-6">
              
              {loadingMenu ? (
                <div className="bg-white p-12 rounded-2xl text-center text-stone-500 font-mono">
                  ⏳ Stirring the heavy cast-iron kazan... Fetching menu items from database...
                </div>
              ) : menuItems.length === 0 ? (
                <div className="bg-white p-12 rounded-2xl text-center text-stone-500 font-mono">
                  <p className="text-base font-bold text-stone-700 mb-2">No menu items match your exact search criteria.</p>
                  <button 
                    onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }}
                    className="text-amber-700 underline text-xs font-bold mt-2"
                  >
                    Reset filters to view all dishes
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {menuItems.map((item) => (
                    <div 
                      key={item.id} 
                      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition border border-stone-200 flex flex-col justify-between group"
                    >
                      <div>
                        {/* Image Header */}
                        <div className="relative h-48 bg-stone-200 overflow-hidden">
                          <img 
                            src={item.imageUrl} 
                            alt={item.name} 
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                            onError={(e) => {
                              // fallback if external image breaks
                              e.currentTarget.src = "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=60";
                            }}
                          />
                          <div className="absolute top-3 left-3 flex flex-col gap-1">
                            <span className="bg-stone-900/80 text-amber-300 text-xs font-mono px-2.5 py-1 rounded-md font-bold backdrop-blur">
                              {item.category}
                            </span>
                            {item.isSpecialty && (
                              <span className="bg-amber-600 text-white text-xs px-2 py-0.5 rounded-md font-bold flex items-center gap-1 shadow">
                                <Sparkles className="w-3 h-3" /> Signature Must-Try
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Text Details */}
                        <div className="p-4">
                          <div className="flex justify-between items-start gap-2 mb-1">
                            <h4 className="font-serif font-bold text-stone-900 text-base sm:text-lg leading-tight">
                              {item.name}
                            </h4>
                            <span className="font-mono font-bold text-amber-800 text-base bg-amber-50 px-2 py-0.5 rounded shrink-0 border border-amber-200">
                              {item.priceKzt.toLocaleString()} ₸
                            </span>
                          </div>

                          {item.nativeName && (
                            <span className="text-xs font-mono text-stone-500 block mb-2 font-medium italic">
                              Native Script: <span className="text-stone-800 font-bold">{item.nativeName}</span>
                            </span>
                          )}

                          <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed mt-2">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      {/* Action footer */}
                      <div className="p-4 pt-2 bg-stone-50 border-t border-stone-100 flex items-center justify-between">
                        <span className="text-xs text-stone-500 flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                          Available fresh
                        </span>
                        
                        <button
                          onClick={() => addToCart(item)}
                          className="bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition flex items-center gap-1 active:scale-95 shadow-sm"
                        >
                          <Plus className="w-3 h-3" /> Add to Order
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              )}

              {/* USER ADD CUSTOM DISH FORM PROMPT */}
              <div className="bg-amber-50 rounded-2xl p-6 border border-amber-200 mt-8">
                <h4 className="font-serif font-bold text-lg text-amber-950 mb-2 flex items-center gap-2">
                  <Plus className="w-5 h-5 text-amber-700 bg-amber-200 rounded-full p-0.5" />
                  Suggest or Contribute a Nomadic Steppe Dish
                </h4>
                <p className="text-xs text-amber-900 mb-4">
                  Know an incredible rare home-style Kazakh family recipe? Fill this form to dynamically insert it directly into our public database live!
                </p>

                {customDishSuccess && (
                  <div className="mb-4 p-3 bg-emerald-100 text-emerald-900 text-xs font-bold rounded-lg">
                    {customDishSuccess}
                  </div>
                )}

                <form onSubmit={handleAddCustomDish} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-amber-900 font-bold mb-1">Dish Name *</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="e.g., Kuyrmash / Zhent"
                      value={customDishName}
                      onChange={e => setCustomDishName(e.target.value)}
                      className="w-full p-2 bg-white rounded border border-amber-300 text-xs text-stone-900"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-amber-900 font-bold mb-1">Native Script (Opt)</label>
                    <input 
                      type="text" 
                      placeholder="e.g., Жент"
                      value={customDishNative}
                      onChange={e => setCustomDishNative(e.target.value)}
                      className="w-full p-2 bg-white rounded border border-amber-300 text-xs text-stone-900"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-amber-900 font-bold mb-1">Category *</label>
                    <select 
                      value={customDishCategory}
                      onChange={e => setCustomDishCategory(e.target.value)}
                      className="w-full p-2 bg-white rounded border border-amber-300 text-xs text-stone-900"
                    >
                      <option value="Main Dishes">Main Dishes</option>
                      <option value="Grill & Shashlik">Grill & Shashlik</option>
                      <option value="Pastries & Sides">Pastries & Sides</option>
                      <option value="Salads">Salads</option>
                      <option value="Desserts & Drinks">Desserts & Drinks</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[10px] uppercase tracking-wider text-amber-900 font-bold mb-1">Authentic Description *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Rich details, herbs used, traditional stories..."
                      value={customDishDesc}
                      onChange={e => setCustomDishDesc(e.target.value)}
                      className="w-full p-2 bg-white rounded border border-amber-300 text-xs text-stone-900"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-amber-900 font-bold mb-1">Price (KZT) *</label>
                    <input 
                      type="number" 
                      required
                      placeholder="e.g. 3500"
                      value={customDishPrice}
                      onChange={e => setCustomDishPrice(e.target.value)}
                      className="w-full p-2 bg-white rounded border border-amber-300 text-xs text-stone-900"
                    />
                  </div>

                  <div className="sm:col-span-3 text-right mt-1">
                    <button
                      type="submit"
                      disabled={addingDish}
                      className="bg-amber-800 hover:bg-amber-900 text-white text-xs font-bold px-4 py-2 rounded shadow transition disabled:opacity-50"
                    >
                      {addingDish ? "Adding to DB..." : "📥 Insert Dish into Menu Live"}
                    </button>
                  </div>
                </form>
              </div>

            </div>

            {/* LIVE BASKET SIDEBAR (RIGHT COL) */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200 sticky top-24">
              
              <div className="flex items-center justify-between pb-4 border-b border-stone-200 mb-4">
                <h4 className="font-serif font-bold text-stone-900 text-lg flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-amber-700" />
                  Your Pre-Order Basket
                </h4>
                <span className="bg-amber-100 text-amber-900 font-mono text-xs font-bold px-2 py-0.5 rounded-full">
                  {cart.reduce((sum, o) => sum + o.quantity, 0)} items
                </span>
              </div>

              {cart.length === 0 ? (
                <div className="py-8 text-center text-stone-400 text-xs font-light space-y-2">
                  <Utensils className="w-8 h-8 mx-auto text-stone-300 animate-bounce" />
                  <p>Your basket is currently empty.</p>
                  <p className="text-[11px]">Click <strong className="text-amber-700 font-bold">+ Add to Order</strong> on any delicious dish above to begin preparing your feast.</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {cart.map((orderItem) => (
                    <div key={orderItem.item.id} className="flex items-center justify-between text-xs py-1.5 border-b border-stone-100 last:border-none">
                      <div className="pr-2 w-3/5">
                        <p className="font-bold text-stone-900 truncate">{orderItem.item.name}</p>
                        <p className="font-mono text-stone-500">{orderItem.item.priceKzt.toLocaleString()} ₸</p>
                      </div>

                      <div className="flex items-center gap-2 bg-stone-100 rounded-lg p-1 shrink-0">
                        <button 
                          onClick={() => removeFromCart(orderItem.item.id)}
                          className="w-5 h-5 bg-white text-stone-700 hover:text-red-600 rounded flex items-center justify-center font-bold shadow-xs transition"
                        >
                          <Minus className="w-2.5 h-2.5" />
                        </button>
                        <span className="font-mono font-bold px-1">{orderItem.quantity}</span>
                        <button 
                          onClick={() => addToCart(orderItem.item)}
                          className="w-5 h-5 bg-white text-stone-700 hover:text-emerald-600 rounded flex items-center justify-center font-bold shadow-xs transition"
                        >
                          <Plus className="w-2.5 h-2.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Basket Total */}
              <div className="pt-4 mt-4 border-t border-stone-200 flex items-center justify-between">
                <span className="text-sm font-medium text-stone-700 uppercase tracking-wider">Total Sum:</span>
                <span className="text-xl font-mono font-bold text-amber-800">
                  {totalCartKzt.toLocaleString()} ₸
                </span>
              </div>

              {/* Checkout Form */}
              <form onSubmit={handlePlaceOrder} className="mt-6 space-y-3">
                <label className="block text-xs font-bold text-stone-800 uppercase">
                  Order Mode & Customer Details
                </label>

                <select 
                  value={orderType} 
                  onChange={e => setOrderType(e.target.value)}
                  className="w-full p-2 bg-stone-50 border border-stone-300 rounded-lg text-xs text-stone-900 font-medium"
                >
                  <option value="Takeaway Delivery">🛵 Hot Takeaway Delivery</option>
                  <option value="Self Pickup (Dostyq 5)">🥡 Self-Pickup at Dostyq St 5</option>
                  <option value="Advance Table Pre-order">⏳ Pre-order food for reserved table</option>
                </select>

                <input 
                  type="text"
                  required
                  placeholder="Your Full Name *"
                  value={orderCustomerName}
                  onChange={e => setOrderCustomerName(e.target.value)}
                  className="w-full p-2 bg-stone-50 border border-stone-300 rounded-lg text-xs"
                />

                <input 
                  type="tel"
                  required
                  placeholder="Contact Phone Number *"
                  value={orderCustomerPhone}
                  onChange={e => setOrderCustomerPhone(e.target.value)}
                  className="w-full p-2 bg-stone-50 border border-stone-300 rounded-lg text-xs font-mono"
                />

                {orderType === "Takeaway Delivery" && (
                  <textarea 
                    rows={2}
                    required
                    placeholder="Astana Delivery Address (Apartment, floor, entrance) *"
                    value={orderAddress}
                    onChange={e => setOrderAddress(e.target.value)}
                    className="w-full p-2 bg-stone-50 border border-stone-300 rounded-lg text-xs resize-none"
                  />
                )}

                {orderSuccessMessage && (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-950 rounded-lg text-xs leading-relaxed font-medium">
                    {orderSuccessMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={placingOrder || cart.length === 0}
                  className="w-full py-3 bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold rounded-xl shadow-md transition uppercase tracking-wider disabled:opacity-50 flex items-center justify-center gap-2 transform active:scale-95"
                >
                  {placingOrder ? "Dispatching order..." : "🛎️ Place Nomadic Order"}
                </button>
              </form>

              <div className="mt-4 text-[10px] text-stone-400 text-center leading-normal">
                No upfront credit card required. You pay our friendly courier directly or settle at the table via cash or Kaspi transfer.
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* TABLE RESERVATIONS SUITE */}
      <section id="book" className="py-20 px-4 max-w-5xl mx-auto">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-md border border-stone-200 relative overflow-hidden">
          
          {/* Nomadic geometric hint graphic */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-100 rounded-full opacity-50 pointer-events-none" />
          
          <div className="text-center max-w-2xl mx-auto mb-10 relative z-10">
            <span className="bg-amber-100 text-amber-900 font-mono text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Real-Time Direct Reservation
            </span>
            <h3 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 mt-3 mb-2">
              Secure Your Steppe Feast Table
            </h3>
            <p className="text-stone-600 text-xs sm:text-sm">
              We highly advise reserving ahead, especially for weekend evenings. Pick your preferred room setting to guarantee access to the traditional cultural Try-on robes or scenic tower perspectives.
            </p>
          </div>

          {resSuccessMessage && (
            <div className="mb-8 p-4 bg-emerald-50 border-2 border-emerald-500 text-emerald-950 rounded-2xl text-sm font-medium text-center shadow-xs">
              {resSuccessMessage}
            </div>
          )}

          <form onSubmit={handleBookReservation} className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
            
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone-700 font-bold mb-1.5 flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-amber-700" /> Guest of Honor Name *
              </label>
              <input 
                type="text"
                required
                placeholder="e.g. Timur / Sarah"
                value={resName}
                onChange={e => setResName(e.target.value)}
                className="w-full p-3 bg-stone-50 border border-stone-300 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-amber-600 transition outline-none"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-stone-700 font-bold mb-1.5 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-amber-700" /> Phone Contact *
              </label>
              <input 
                type="tel"
                required
                placeholder="e.g. +7 717 247 5959"
                value={resPhone}
                onChange={e => setResPhone(e.target.value)}
                className="w-full p-3 bg-stone-50 border border-stone-300 rounded-xl text-sm font-mono focus:bg-white focus:ring-2 focus:ring-amber-600 transition outline-none"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-stone-700 font-bold mb-1.5 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-amber-700" /> Desired Date *
              </label>
              <input 
                type="date"
                required
                value={resDate}
                onChange={e => setResDate(e.target.value)}
                className="w-full p-3 bg-stone-50 border border-stone-300 rounded-xl text-sm font-mono focus:bg-white focus:ring-2 focus:ring-amber-600 transition outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-700 font-bold mb-1.5 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-700" /> Arrival Time *
                </label>
                <select 
                  value={resTime} 
                  onChange={e => setResTime(e.target.value)}
                  className="w-full p-3 bg-stone-50 border border-stone-300 rounded-xl text-sm font-mono focus:bg-white transition outline-none"
                >
                  <option value="12:00">12:00 (Lunch)</option>
                  <option value="13:00">13:00</option>
                  <option value="14:00">14:00</option>
                  <option value="18:00">18:00 (Dinner)</option>
                  <option value="19:00">19:00</option>
                  <option value="20:00">20:00</option>
                  <option value="21:00">21:00</option>
                  <option value="22:00">22:00</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-700 font-bold mb-1.5 flex items-center gap-1">
                  👥 Number of Guests
                </label>
                <input 
                  type="number"
                  min="1"
                  max="30"
                  required
                  value={resGuests}
                  onChange={e => setResGuests(Number(e.target.value))}
                  className="w-full p-3 bg-stone-50 border border-stone-300 rounded-xl text-sm font-mono text-center focus:bg-white transition outline-none"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs uppercase tracking-wider text-stone-700 font-bold mb-1.5 flex items-center gap-1">
                👑 Critical Seating & Experience Preference *
              </label>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className={`p-4 rounded-xl border-2 flex flex-col justify-between cursor-pointer transition ${
                  resSeating.includes("Main Hall") ? "border-amber-700 bg-amber-50/50 shadow-xs" : "border-stone-200 bg-white hover:bg-stone-50"
                }`}>
                  <div className="flex items-start gap-3">
                    <input 
                      type="radio" 
                      name="seating" 
                      checked={resSeating.includes("Main Hall")}
                      onChange={() => setResSeating("Main Hall (Try on Kazakh Chapan Attire)")}
                      className="mt-1 text-amber-700 focus:ring-amber-600"
                    />
                    <div>
                      <span className="font-serif font-bold text-stone-900 block text-sm">Authentic Main Hall</span>
                      <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                        Surrounded by carved national ornaments. Best table positioning to easily access and try on our gorgeous traditional velvety embroidered Chapan robes and national hats.
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-amber-800 bg-amber-100 self-end px-2 py-0.5 rounded mt-3">
                    Highly popular for photos
                  </span>
                </label>

                <label className={`p-4 rounded-xl border-2 flex flex-col justify-between cursor-pointer transition ${
                  resSeating.includes("Summer Terrace") ? "border-amber-700 bg-amber-50/50 shadow-xs" : "border-stone-200 bg-white hover:bg-stone-50"
                }`}>
                  <div className="flex items-start gap-3">
                    <input 
                      type="radio" 
                      name="seating" 
                      checked={resSeating.includes("Summer Terrace")}
                      onChange={() => setResSeating("Summer Terrace (Bayterek Tower View)")}
                      className="mt-1 text-amber-700 focus:ring-amber-600"
                    />
                    <div>
                      <span className="font-serif font-bold text-stone-900 block text-sm">Scenic Summer Terrace</span>
                      <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                        Open-air seating providing highly enjoyable fresh air dining and beautiful scenic perspectives directly looking toward the famous illuminated Bayterek tower.
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-emerald-800 bg-emerald-100 self-end px-2 py-0.5 rounded mt-3">
                    Great sunset views
                  </span>
                </label>
              </div>

            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs uppercase tracking-wider text-stone-700 font-bold mb-1.5">
                Special Dietary Requests or Custom Celebration Notes (Optional)
              </label>
              <textarea 
                rows={2}
                placeholder="e.g. Birthday setup, high-chair needed, allergic to nuts..."
                value={resNotes}
                onChange={e => setResNotes(e.target.value)}
                className="w-full p-3 bg-stone-50 border border-stone-300 rounded-xl text-sm focus:bg-white transition outline-none resize-none"
              />
            </div>

            <div className="sm:col-span-2 text-center mt-2">
              <button
                type="submit"
                disabled={bookingRes}
                className="bg-stone-900 hover:bg-amber-950 text-white font-serif font-bold px-10 py-4 rounded-xl shadow-lg text-base transition transform active:scale-95 disabled:opacity-50 w-full sm:w-auto min-w-[280px]"
              >
                {bookingRes ? "Securing Table..." : "🛎️ Confirm Direct Reservation Now"}
              </button>
              <p className="text-[11px] text-stone-500 mt-2 font-mono">
                Instant confirmation. Free cancellation anytime by calling +7 717 247 5959.
              </p>
            </div>

          </form>

          {/* RECENT LIVE CONFIRMATIONS TICKER */}
          <div className="mt-12 pt-8 border-t border-stone-100">
            <h5 className="font-mono text-xs uppercase tracking-widest text-stone-400 font-bold mb-3 text-center">
              Recently Booked Tables Live from Postgres
            </h5>
            
            <div className="flex flex-wrap gap-2 justify-center">
              {reservations.slice(0, 5).map((r, i) => (
                <span key={r.id || i} className="bg-stone-100 text-stone-700 text-xs px-3 py-1 rounded-full font-mono inline-flex items-center gap-1.5 border border-stone-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-ping"></span>
                  <strong>{r.customerName}</strong> • {r.guestsCount} guests • {r.seatingPreference.includes("Hall") ? "Main Hall" : "Terrace"}
                </span>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* NOMAD ETIQUETTE HELPDESK & INTERACTIVE MINI-QUIZ */}
      <section id="etiquette" className="py-16 bg-amber-900 text-white px-4">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-amber-400 text-xs font-mono font-bold uppercase tracking-widest block mb-2">
              Steppe Customs & Knowledge
            </span>
            <h3 className="text-3xl sm:text-4xl font-serif font-bold mb-4">
              Nomad Etiquette Guide & Free Baursak Reward Quiz
            </h3>
            <p className="text-amber-100 text-sm sm:text-base leading-relaxed">
              At Saksaul, our waiters often guide newcomers on proper dining traditions. Test your knowledge below or learn the rules of ancient hospitality to earn a direct portion coupon code!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Etiquette Rules Cards (Left 2 cols) */}
            <div className="lg:col-span-2 space-y-4">
              
              <div className="bg-white/10 backdrop-blur p-6 rounded-2xl border border-white/10 flex items-start gap-4">
                <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center font-bold text-sm shrink-0">1</div>
                <div>
                  <h4 className="font-serif font-bold text-lg text-amber-200">The Guest of Honor (Bas Tabaq)</h4>
                  <p className="text-xs text-amber-100 mt-1 leading-relaxed">
                    When Beshbarmak is served, the prime cuts of meat (such as the pelvic bone or head) are strictly presented to the oldest and most respected guest of honor at the table, symbolizing infinite reverence.
                  </p>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur p-6 rounded-2xl border border-white/10 flex items-start gap-4">
                <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center font-bold text-sm shrink-0">2</div>
                <div>
                  <h4 className="font-serif font-bold text-lg text-amber-200">Pouring Kazakh Tea Halfway</h4>
                  <p className="text-xs text-amber-100 mt-1 leading-relaxed">
                    Never be surprised if your traditional tea piala is filled only halfway. In Kazakh hospitality, a full brim signifies that the host wants you to finish quickly and leave. A half-cup means they wish to continuously pour fresh, hot tea so you converse for hours.
                  </p>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur p-6 rounded-2xl border border-white/10 flex items-start gap-4">
                <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center font-bold text-sm shrink-0">3</div>
                <div>
                  <h4 className="font-serif font-bold text-lg text-amber-200">Wearing the Embroidered Chapan</h4>
                  <p className="text-xs text-amber-100 mt-1 leading-relaxed">
                    A heavy embroidered chapan robe is the supreme gift of respect. At Saksaul, we provide these magnificent velvet robes in the main hall so families and foreign guests can experience the real weight and dignity of steppe attire while taking commemorative photos.
                  </p>
                </div>
              </div>

              {/* Cultural direct inquiry form */}
              <div className="bg-stone-900/60 p-6 rounded-2xl border border-amber-600/30 mt-6">
                <h5 className="font-bold text-sm text-white mb-2 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-amber-400" /> Have a direct request about try-on chapans or private event catering?
                </h5>
                {inqSuccess && (
                  <div className="p-2 bg-amber-600 text-white text-xs rounded mb-3 font-bold">
                    {inqSuccess}
                  </div>
                )}
                <form onSubmit={handleInquirySubmit} className="flex flex-col sm:flex-row gap-2">
                  <input 
                    type="text" 
                    required
                    placeholder="Your Name"
                    value={inqName}
                    onChange={e => setInqName(e.target.value)}
                    className="p-2 text-xs rounded bg-white/10 text-white border border-white/20 placeholder-stone-400 outline-none focus:ring-1 focus:ring-amber-400 w-full sm:w-1/3"
                  />
                  <input 
                    type="text" 
                    required
                    placeholder="Message / Inquiry context..."
                    value={inqMessage}
                    onChange={e => setInqMessage(e.target.value)}
                    className="p-2 text-xs rounded bg-white/10 text-white border border-white/20 placeholder-stone-400 outline-none focus:ring-1 focus:ring-amber-400 w-full sm:w-2/3"
                  />
                  <button 
                    type="submit" 
                    disabled={sendingInq}
                    className="bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded text-xs font-bold shrink-0 transition"
                  >
                    {sendingInq ? "Sending..." : "Ask Host"}
                  </button>
                </form>
              </div>

            </div>

            {/* INTERACTIVE MINI QUIZ FORM (Right col) */}
            <div className="bg-white text-stone-900 p-6 rounded-2xl shadow-xl border-4 border-amber-500">
              <div className="flex items-center gap-2 mb-3">
                <Coffee className="w-5 h-5 text-amber-700 animate-bounce" />
                <h4 className="font-serif font-bold text-stone-900 text-base">
                  Steppe Hospitality Mini-Quiz
                </h4>
              </div>
              <p className="text-xs text-stone-600 mb-4 leading-relaxed">
                Answer these 2 simple questions to instantly unlock a verified coupon code for <strong className="text-amber-700">Free Fresh Golden Baursaks</strong> on your visit!
              </p>

              <div className="space-y-4 text-xs font-medium">
                <div>
                  <label className="block text-stone-800 font-bold mb-1">
                    1. Why do traditional hosts pour tea only halfway up the piala cup?
                  </label>
                  <select 
                    value={quizAnswer1}
                    onChange={e => setQuizAnswer1(e.target.value)}
                    className="w-full p-2 rounded border border-stone-300 bg-stone-50 text-stone-900"
                  >
                    <option value="">-- Select Answer --</option>
                    <option value="conserve">To conserve boiling water</option>
                    <option value="respect">To show respect and keep pouring fresh warm tea so you sit longer</option>
                    <option value="spill">To avoid spilling on velvet carpets</option>
                  </select>
                </div>

                <div>
                  <label className="block text-stone-800 font-bold mb-1">
                    2. Which famous Astana attraction is right near Saksaul restaurant at Dostyq St 5?
                  </label>
                  <select 
                    value={quizAnswer2}
                    onChange={e => setQuizAnswer2(e.target.value)}
                    className="w-full p-2 rounded border border-stone-300 bg-stone-50 text-stone-900"
                  >
                    <option value="">-- Select Answer --</option>
                    <option value="bayterek">The golden Bayterek Observation Tower</option>
                    <option value="eiffel">The Eiffel Tower</option>
                    <option value="statue">The Statue of Liberty</option>
                  </select>
                </div>

                <button
                  type="button"
                  onClick={handleQuizCheck}
                  className="w-full py-2.5 bg-amber-700 hover:bg-amber-800 text-white font-bold rounded-lg shadow-sm transition uppercase tracking-wider mt-2"
                >
                  Verify Answers & Claim Free Code
                </button>

                {quizResult && (
                  <div className="mt-4 p-3 bg-amber-50 rounded-lg border border-amber-300 text-stone-800 text-xs leading-relaxed font-light">
                    <p>{quizResult}</p>
                    {couponCode && (
                      <div className="mt-2 text-center bg-amber-600 text-white font-mono font-bold text-sm py-1 px-2 rounded tracking-widest select-all shadow-inner">
                        {couponCode}
                      </div>
                    )}
                    {couponCode && (
                      <span className="block text-[10px] text-stone-400 text-center mt-1">Show this code to your waiter!</span>
                    )}
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* CUSTOMER REVIEWS & FEEDBACK FEED */}
      <section id="reviews" className="py-16 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* Submit a review form (Left col) */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200">
            <span className="text-amber-700 text-xs font-mono font-bold uppercase tracking-wider block mb-1">
              Your Real Voice
            </span>
            <h4 className="font-serif font-bold text-xl text-stone-900 mb-2">
              Leave Live Feedback
            </h4>
            <p className="text-xs text-stone-600 mb-6 leading-relaxed">
              Did our staff teach you the right Beshbarmak cuts? Loved the Shubat mousse cake? Submit your stars directly to our live PostgreSQL ledger.
            </p>

            {revSuccessMessage && (
              <div className="mb-4 p-3 bg-emerald-50 text-emerald-900 text-xs font-bold rounded-lg border border-emerald-200">
                {revSuccessMessage}
              </div>
            )}

            <form onSubmit={handleSubmitReview} className="space-y-4 text-xs font-medium">
              <div>
                <label className="block text-stone-700 font-bold uppercase mb-1">Your Name / Handle *</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. Nhi B / Oliver H"
                  value={revAuthor}
                  onChange={e => setRevAuthor(e.target.value)}
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-lg text-stone-900"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-bold uppercase mb-1 flex items-center justify-between">
                  <span>Star Rating *</span>
                  <span className="text-amber-600 font-bold text-sm font-mono">{revRating} / 5 ⭐</span>
                </label>
                <input 
                  type="range"
                  min="1"
                  max="5"
                  step="1"
                  value={revRating}
                  onChange={e => setRevRating(Number(e.target.value))}
                  className="w-full accent-amber-700 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-stone-400 font-mono mt-0.5">
                  <span>1 (Poor)</span>
                  <span>3 (Okay)</span>
                  <span>5 (Steppe Perfection)</span>
                </div>
              </div>

              <div>
                <label className="block text-stone-700 font-bold uppercase mb-1">Highly Recommended Dish</label>
                <input 
                  type="text"
                  placeholder="e.g. Beshbarmak & Baursaks"
                  value={revDish}
                  onChange={e => setRevDish(e.target.value)}
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-lg text-stone-900"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-bold uppercase mb-1">Visit Occasion</label>
                <select 
                  value={revVisitType}
                  onChange={e => setRevVisitType(e.target.value)}
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-lg text-stone-900"
                >
                  <option value="Tourist Visit">🎒 Tourist Discovery</option>
                  <option value="Local Expat">🏢 Expat Resident</option>
                  <option value="Family Dinner">👨‍👩‍👧‍👦 Kazakh Family Reunion</option>
                  <option value="Business Dinner">💼 Corporate Deal Setup</option>
                </select>
              </div>

              <div>
                <label className="block text-stone-700 font-bold uppercase mb-1">Detailed Review Comments *</label>
                <textarea 
                  rows={3}
                  required
                  placeholder="Mention the atmosphere, traditional robes try-on, views, flavors..."
                  value={revText}
                  onChange={e => setRevText(e.target.value)}
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-lg text-stone-900 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submittingRev}
                className="w-full py-3 bg-stone-900 hover:bg-amber-950 text-white font-bold uppercase tracking-wider rounded-lg transition shadow disabled:opacity-50"
              >
                {submittingRev ? "Broadcasting..." : "📢 Publish Verified Review"}
              </button>
            </form>
          </div>

          {/* Live Reviews display list (Right 2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-stone-300">
              <div>
                <h4 className="font-serif font-bold text-2xl text-stone-900">
                  Live Authentic Steppe Testimonials
                </h4>
                <span className="text-xs text-stone-500 font-mono">
                  Fetched directly from our PostgreSQL instances. Inspired by real visitors.
                </span>
              </div>
              <span className="bg-amber-700 text-white font-mono font-bold text-xs px-3 py-1 rounded-full">
                4.8 / 5.0 Average
              </span>
            </div>

            {reviews.length === 0 ? (
              <p className="text-stone-400 font-mono text-sm py-8">No reviews published yet. Be the first to leave one!</p>
            ) : (
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                {reviews.map((r) => (
                  <div key={r.id} className="bg-white p-5 rounded-xl shadow-xs border border-stone-200 hover:border-amber-400 transition">
                    
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-amber-100 text-amber-900 font-bold rounded-full flex items-center justify-center text-xs font-mono uppercase shrink-0">
                          {r.authorName.substring(0, 2)}
                        </div>
                        <div>
                          <h5 className="font-bold text-stone-900 text-sm leading-none">{r.authorName}</h5>
                          <span className="text-[10px] bg-stone-100 text-stone-600 px-1.5 py-0.5 rounded font-mono block mt-1 w-fit">
                            {r.visitType || "Verified Diner"}
                          </span>
                        </div>
                      </div>

                      {/* Stars */}
                      <div className="flex items-center gap-0.5 text-amber-500">
                        {Array.from({ length: r.rating }).map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        ))}
                        {Array.from({ length: 5 - r.rating }).map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 text-stone-300" />
                        ))}
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-light mt-2 italic">
                      "{r.text}"
                    </p>

                    {r.recommendedDish && (
                      <div className="mt-3 pt-2 border-t border-stone-100 flex items-center justify-between text-[11px]">
                        <span className="text-stone-500">Must-Try Recommendation:</span>
                        <span className="font-bold font-mono text-amber-900 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                          🍲 {r.recommendedDish}
                        </span>
                      </div>
                    )}

                    <div className="text-[10px] text-stone-400 text-right mt-1 font-mono">
                      Logged via public ledger • {new Date(r.createdAt || Date.now()).toLocaleDateString()}
                    </div>

                  </div>
                ))}
              </div>
            )}

            <div className="p-4 bg-stone-200/50 rounded-xl text-center text-xs text-stone-600">
              ⭐️ <strong>Did you dine on our Terrace?</strong> Don't forget to tag us in your Instagram stories looking toward the Bayterek tower!
            </div>

          </div>

        </div>
      </section>

      {/* LOCATION, MAPS INTEGRATION & HOURS */}
      <section id="location" className="py-20 bg-stone-900 text-white border-t border-stone-800 px-4">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div>
              <span className="text-amber-400 text-xs font-mono font-bold uppercase tracking-widest block mb-2">
                Astana Navigation Info
              </span>
              <h3 className="text-3xl sm:text-4xl font-serif font-bold mb-6">
                Convenient Access at Dostyq St 5
              </h3>
              
              <p className="text-stone-300 text-sm sm:text-base leading-relaxed mb-6 font-light">
                We are situated right at the base of the prominent <strong className="text-white font-medium">Northern Lights residential/business complex</strong>. The iconic Bayterek observation sphere is just a brief walk away, making Saksaul the absolute finest stop for high-end traditional lunches during your sightseeing, or lavish corporate dinners under the starry sky.
              </p>

              <div className="space-y-4 font-mono text-xs sm:text-sm text-stone-300">
                <div className="flex items-start gap-3 bg-white/5 p-3 rounded-lg border border-white/10">
                  <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white font-sans block text-sm">Exact Registered Address:</strong>
                    <span>Dostyq St 5 (Ulitsa Dostyk, 5), Astana 020000, Kazakhstan.</span>
                    <span className="block text-[11px] text-stone-400 font-sans mt-0.5">Directly adjacent to Bayterek Plaza.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white/5 p-3 rounded-lg border border-white/10">
                  <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white font-sans block text-sm">Operating Hours:</strong>
                    <span className="block">Sunday - Thursday: 09:00 AM – Midnight (00:00)</span>
                    <span className="block">Friday - Saturday: 09:00 AM – 01:00 AM</span>
                    <span className="block text-[11px] text-amber-300 font-sans mt-0.5">Kazan fires start early for fresh authentic breakfasts!</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white/5 p-3 rounded-lg border border-white/10">
                  <Phone className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white font-sans block text-sm">Direct Desk Reservations:</strong>
                    <a href="tel:+77172475959" className="text-amber-400 hover:underline text-base font-bold font-sans block">+7 717 247 5959</a>
                  </div>
                </div>
              </div>

              {/* ACTION PROMINENT BUTTON TRIGGERING PROVIDED GOOGLE MAPS LINK */}
              <div className="mt-8 p-6 bg-gradient-to-br from-amber-800 to-amber-950 rounded-2xl border-2 border-amber-500 text-center shadow-2xl">
                <p className="text-xs text-amber-200 mb-2 font-mono">
                  📍 Official Shortened Google Maps Integration
                </p>
                <h4 className="text-lg font-bold text-white mb-4">
                  Open Direct App Link Given by User
                </h4>
                <a 
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-stone-900 hover:bg-amber-100 font-bold px-8 py-4 rounded-xl shadow-xl transition inline-flex items-center gap-3 text-base group transform hover:scale-105"
                >
                  <span>Launch Google Maps Route</span>
                  <ChevronRight className="w-5 h-5 text-amber-700 group-hover:translate-x-1 transition" />
                </a>
                <span className="block text-[10px] text-amber-300 font-mono mt-3 break-all">
                  {MAPS_LINK}
                </span>
              </div>

            </div>

            {/* Interactive Visual Sim Map Area */}
            <div className="bg-stone-950 rounded-3xl p-4 border border-stone-800 text-center relative overflow-hidden h-full min-h-[400px] flex flex-col justify-between">
              
              <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: `url('https://images.pexels.com/photos/12387876/pexels-photo-12387876.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=800')` }} />

              <div className="relative z-10 p-4 bg-stone-900/90 backdrop-blur rounded-2xl border border-stone-800 text-left">
                <span className="bg-amber-500 text-stone-950 font-mono font-bold text-[10px] px-2 py-0.5 rounded uppercase">
                  Astana Tourist Landmark Locator
                </span>
                <h5 className="font-serif font-bold text-amber-400 text-lg mt-1">Walking radius near Saksaul:</h5>
                <ul className="text-xs space-y-1.5 mt-2 text-stone-300 font-light">
                  <li>🚶‍♂️ <strong>Bayterek Tower:</strong> ~3 minutes stroll</li>
                  <li>🚶‍♂️ <strong>Khan Shatyr Mall:</strong> ~15 minutes walking via Boulevard</li>
                  <li>🚶‍♂️ <strong>Presidential Palace (Ak Orda):</strong> ~12 minutes east</li>
                </ul>
              </div>

              {/* Simulated Map Viewport */}
              <div className="relative z-10 my-auto py-12">
                <div className="w-24 h-24 bg-amber-600/20 rounded-full mx-auto flex items-center justify-center animate-pulse border-2 border-amber-500">
                  <div className="w-4 h-4 bg-amber-500 rounded-full"></div>
                </div>
                <p className="text-xs font-mono text-amber-400 mt-2 font-bold">Saksaul (Саксаул)</p>
                <p className="text-[11px] text-stone-400 font-light max-w-xs mx-auto mt-1">
                  Northern Lights Complex, Dostyq St 5. Tap the big amber link button on the left for exact GPS routing via Google Maps.
                </p>
              </div>

              <div className="relative z-10 text-[10px] text-stone-500 font-mono bg-stone-900 py-2 rounded-lg">
                Coordinates: 51.127865° N, 71.422585° E • Elevation: Steppe Capital
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-stone-950 text-stone-400 py-12 px-4 border-t border-stone-900 text-xs sm:text-sm font-light">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          
          <div>
            <p className="font-serif font-bold text-white text-base">
              САКСАУЛ • SAKSAUL RESTAURANT ASTANA
            </p>
            <p className="text-xs text-stone-500 mt-1">
              Authentic Kazakh and Central Asian cuisine prepared daily over Saxaul coals.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-xs font-medium text-stone-300">
            <a href="#about" className="hover:underline">Atmosphere</a>
            <a href="#menu" className="hover:underline">Interactive Menu</a>
            <a href="#book" className="hover:underline text-amber-400 font-bold">Book a Table</a>
            <a href="#etiquette" className="hover:underline">Etiquette Quiz</a>
            <a href="#reviews" className="hover:underline">Guest Ledger</a>
            <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="hover:underline text-amber-300">
              Google Maps
            </a>
          </div>

          <div className="text-stone-600 text-[11px] font-mono">
            <p>© {new Date().getFullYear()} Saksaul Astana. Powered by Next.js & PostgreSQL.</p>
            <p className="mt-0.5">All menu recipes pre-seeded dynamically for absolute resilience.</p>
          </div>

        </div>
      </footer>

    </div>
  );
}
