"use client";

import { useState } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
    const [loading, setLoading] = useState(false);
    const setAuth = useAuthStore((state: any) => state.setAuth);
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        setTimeout(() => {
            const mockUser = { id: "1", name: "Dharshan", email: "dharshan@example.com" };
            const mockToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.dummy_token_data";
            setAuth(mockUser, mockToken);
            router.push("/");
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-white flex">
            {/* Left Decoration Panel (Brand Color) */}
            <div className="hidden lg:flex lg:w-1/2 bg-brand-orange items-center justify-center p-24 text-white">
                <div className="max-w-md">
                    <h1 className="text-6xl font-black mb-6 tracking-tighter italic">Hungry?</h1>
                    <p className="text-xl font-medium opacity-90 leading-relaxed mb-8 italic">
                        Order food from favourite restaurants near you.
                    </p>
                    <div className="w-full aspect-square rounded-4xl bg-white/10 border border-white/20 backdrop-blur-sm shadow-premium overflow-hidden">
                        <img src="/images/login_visual.png" className="w-full h-full object-cover mix-blend-overlay" />
                    </div>
                </div>
            </div>

            {/* Right Login Section */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50">
                <div className="w-full max-w-md">
                    <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-brand-orange transition-colors mb-12 font-bold group">
                        <div className="p-2 rounded-full bg-white shadow-sm ring-1 ring-black/5 group-hover:scale-110 transition-transform">
                            <ArrowLeft size={18} />
                        </div>
                        Back to browsing
                    </Link>

                    <div className="bg-white p-10 md:p-14 rounded-4xl shadow-premium ring-1 ring-black/5">
                        <div className="mb-10">
                            <h2 className="text-4xl font-black text-gray-800 mb-3 tracking-tight italic">Login</h2>
                            <p className="text-gray-500 font-bold">enter your details to start ordering</p>
                        </div>

                        <form onSubmit={handleLogin} className="space-y-6">
                            <div className="space-y-2">
                                <input
                                    type="email"
                                    required
                                    placeholder="Email or phone number"
                                    className="w-full px-6 py-5 rounded-2xl bg-gray-100/50 border-none focus:bg-white focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all placeholder:text-gray-500 font-bold text-gray-800"
                                />
                            </div>

                            <div className="space-y-2">
                                <input
                                    type="password"
                                    required
                                    placeholder="Password"
                                    className="w-full px-6 py-5 rounded-2xl bg-gray-100/50 border-none focus:bg-white focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all placeholder:text-gray-500 font-bold text-gray-800"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-5 rounded-2xl bg-brand-orange text-white font-black text-lg hover:bg-brand-orange/90 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-orange/20 disabled:opacity-50 tracking-wide uppercase italic"
                            >
                                {loading ? (
                                    <Loader2 className="animate-spin" size={24} />
                                ) : (
                                    "Login"
                                )}
                            </button>
                        </form>

                        <div className="mt-12 text-center">
                            <p className="text-gray-500 font-bold">
                                New user? <span className="text-brand-orange cursor-pointer hover:underline">Create an account</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
