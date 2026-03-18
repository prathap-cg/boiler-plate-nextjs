"use client";

import { useAuthStore } from "@/store/useAuthStore";
import { Search, Filter, Star, Clock } from "lucide-react";

const CATEGORIES = [
    { name: "Offers", img: "/images/cat_dessert.png" },
    { name: "Burgers", img: "/images/cat_burger.png" },
    { name: "Pizzas", img: "/images/cat_pizza.png" },
    { name: "South Indian", img: "/images/cat_south_indian.png" },
    { name: "North Indian", img: "/images/cat_biryani.png" },
    { name: "Desserts", img: "/images/cat_dessert.png" },
    { name: "Chinese", img: "/images/cat_burger.png" },
    { name: "Biryani", img: "/images/cat_birya  ni.png" },
];

const RESTAURANTS = [
    { id: 1, name: "Burger King", rating: 4.2, time: "25-30 mins", cuisines: "Burgers, American", location: "RS Puram", offer: "60% OFF UPTO ₹120", img: "/images/res_burger_king.png" },
    { id: 2, name: "Pizza Hut", rating: 3.9, time: "35-40 mins", cuisines: "Pizzas, Italian", location: "Peelamedu", offer: "FREE Delivery", img: "/images/res_pizza_hut.png" },
    { id: 3, name: "Saravana Bhavan", rating: 4.5, time: "20-25 mins", cuisines: "South Indian", location: "Gandhipuram", offer: "₹100 OFF on ₹400", img: "/images/res_saravana_bhavan.png" },
    { id: 4, name: "Wow! Momo", rating: 4.1, time: "30-35 mins", cuisines: "Tibetan, Chinese", location: "Brookefields", offer: "BUY 1 GET 1", img: "/images/res_kfc.png" },
    { id: 5, name: "KFC", rating: 4.0, time: "25-30 mins", cuisines: "Fried Chicken, Fast Food", location: "Hope College", offer: "20% OFF", img: "/images/res_kfc.png" },
    { id: 6, name: "Haribhavanam", rating: 4.4, time: "40-45 mins", cuisines: "South Indian, Non-Veg", location: "Peelamedu", offer: "₹50 OFF", img: "/images/res_saravana_bhavan.png" },
];

export default function Home() {
    const { isAuthenticated, user } = useAuthStore();

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
            {/* Category Slider Mockup */}
            <section className="mb-12 overflow-x-auto no-scrollbar py-4">
                <h2 className="text-2xl font-extrabold mb-8 text-gray-800">What's on your mind?</h2>
                <div className="flex gap-8 min-w-max">
                    {CATEGORIES.map((cat, i) => (
                        <div key={i} className="flex flex-col items-center gap-3 cursor-pointer group">
                            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden bg-gray-50 border border-gray-100 transition-transform group-hover:scale-95 duration-300">
                                <img src={cat.img} alt={cat.name} className="w-full h-full object-cover" />
                            </div>
                            <span className="font-bold text-gray-600 group-hover:text-gray-900 text-sm md:text-base">
                                {cat.name}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            <hr className="mb-12 border-gray-100" />

            {/* Restaurant List Section */}
            <section>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                    <h2 className="text-2xl font-extrabold text-gray-800">
                        Restaurants with online food delivery in Coimbatore
                    </h2>
                    <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                        {["Filter", "Sort By", "Fast Delivery", "New on Food", "Ratings 4.0+", "Pure Veg", "Offers"].map((f, i) => (
                            <button key={i} className="px-4 py-2 rounded-full border border-gray-200 text-sm font-semibold text-gray-600 whitespace-nowrap hover:bg-gray-50 flex items-center gap-1.5 transition-all">
                                {f === "Filter" && <Filter size={14} />}
                                {f}
                                {f === "Sort By" && <ChevronDown size={14} />}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
                    {RESTAURANTS.map((res) => (
                        <div key={res.id} className="group cursor-pointer transition-transform duration-200 active:scale-95">
                            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-4 shadow-sm bg-gray-100">
                                <img src={res.img} alt={res.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                                    <p className="text-white font-black text-xl tracking-tight uppercase">{res.offer}</p>
                                </div>
                            </div>
                            <div className="px-1">
                                <h3 className="text-lg font-bold text-gray-800 truncate mb-1">{res.name}</h3>
                                <div className="flex items-center gap-2 font-bold text-gray-700 text-sm mb-1">
                                    <div className="w-5 h-5 rounded-full bg-green-600 flex items-center justify-center text-white scale-90">
                                        <Star size={12} fill="currentColor" />
                                    </div>
                                    <span>{res.rating}</span>
                                    <span>•</span>
                                    <span>{res.time}</span>
                                </div>
                                <p className="text-gray-500 font-medium text-[15px] truncate">{res.cuisines}</p>
                                <p className="text-gray-500 font-medium text-[15px] truncate">{res.location}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

function ChevronDown({ size }: { size: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
    );
}
