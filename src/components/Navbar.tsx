"use client";

import Link from "next/link";
import { useAuthStore } from "@/store/useAuthStore";
import { LogOut, User, Search, MapPin, ChevronDown } from "lucide-react";

export default function Navbar() {
    const { isAuthenticated, user, logout } = useAuthStore();

    return (
        <nav className="fixed top-0 w-full z-50 bg-white border-b border-gray-100 px-4 md:px-8 py-4 flex justify-between items-center transition-all shadow-sm">
            <div className="flex items-center gap-8">
                <Link href="/" className="flex items-center gap-2">
                    <span className="text-3xl font-black text-brand-orange tracking-tighter hover:scale-105 transition-transform">
                        FOODLOGO
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-brand-orange cursor-pointer transition-colors max-w-[200px] truncate">
                    <MapPin size={18} className="text-brand-orange" />
                    <span className="border-b border-gray-800 pb-0.5">Other</span>
                    <span className="text-gray-400 font-normal">Coimbatore, Tamil Nadu...</span>
                    <ChevronDown size={16} className="text-brand-orange" />
                </div>
            </div>

            <div className="flex items-center gap-4 md:gap-8">
                <div className="hidden lg:flex items-center gap-2 text-gray-600 hover:text-brand-orange cursor-pointer transition-colors font-medium">
                    <Search size={20} />
                    <span>Search</span>
                </div>

                {isAuthenticated ? (
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                            <div className="w-8 h-8 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                                <User size={18} />
                            </div>
                            <span className="hidden sm:inline">{user?.name || "User"}</span>
                        </div>
                        <button
                            onClick={() => logout()}
                            className="text-sm font-semibold text-gray-600 hover:text-brand-red transition-colors flex items-center gap-2"
                        >
                            <LogOut size={16} />
                            Logout
                        </button>
                    </div>
                ) : (
                    <Link
                        href="/login"
                        className="text-sm font-semibold text-gray-700 hover:text-brand-orange transition-colors"
                    >
                        Sign In
                    </Link>
                )}
            </div>
        </nav>
    );
}
