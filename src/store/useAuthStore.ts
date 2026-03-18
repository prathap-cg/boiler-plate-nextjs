import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { storage } from "@/lib/storage";
import { toast } from "sonner";

/**
 * Auth Store Interface
 */
interface AuthState {
    user: any | null;
    token: string | null;
    isAuthenticated: boolean;
    setAuth: (user: any, token: string) => void;
    logout: () => void;
}

/**
 * Zustand Auth Store with Persistence
 * 
 * This store handles user authentication state and persists it to local storage
 * using our storage abstraction.
 */
export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            token: null,
            isAuthenticated: false,

            /**
             * Set authentication data
             */
            setAuth: (user, token) => {
                set({ user, token, isAuthenticated: true });
                toast.success(`Welcome back, ${user.name}!`);
            },

            /**
             * Clear authentication data (Logout)
             */
            logout: () => {
                set({ user: null, token: null, isAuthenticated: false });
                toast.info("Logged out successfully");
                // Optional: Redirect to login or home
                if (typeof window !== "undefined") {
                    window.location.href = "/login";
                }
            },
        }),
        {
            name: "auth-storage",
            storage: createJSONStorage(() => storage as any),
        }
    )
);
