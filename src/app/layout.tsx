import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
    title: "Next.js Boilerplate - Auth & Zustand",
    description: "A premium Next.js setup with Zustand, Axios interceptors, and Auth persistence.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.variable} ${outfit.variable} font-sans min-h-screen bg-white`}>
                <Navbar />
                <Toaster richColors position="top-right" />
                <main className="pt-24 pb-20">
                    {children}
                </main>
            </body>
        </html>
    );
}
