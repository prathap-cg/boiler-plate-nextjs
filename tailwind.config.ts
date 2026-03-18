import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                brand: {
                    orange: "#fc8019", // Swiggy Orange
                    red: "#e23744",    // Zomato Red
                    green: "#48c479",
                },
                primary: {
                    DEFAULT: "#fc8019",
                    foreground: "#ffffff",
                },
            },
            boxShadow: {
                'card': '0 2px 8px rgba(0, 0, 0, 0.1)',
                'premium': '0 15px 40px -10px rgba(0, 0, 0, 0.1)',
            },
            borderRadius: {
                '4xl': '2rem',
            }
        },
    },
    plugins: [],
};
export default config;
