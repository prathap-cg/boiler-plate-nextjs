import axios from "axios";
import { useAuthStore } from "@/store/useAuthStore";
import { toast } from "sonner";

/**
 * Axios Instance Configuration
 */
const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || "https://api.example.com",
    headers: {
        "Content-Type": "application/json",
    },
});

/**
 * Request Interceptor
 * 
 * Automatically attaches the JWT token to every outgoing request
 * if the user is authenticated.
 */
api.interceptors.request.use(
    (config) => {
        const token = useAuthStore.getState().token;
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

/**
 * Response Interceptor
 * 
 * Handles common error cases, such as 401 Unauthorized (Token expired).
 * If a 401 is received, it triggers a logout.
 */
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response?.status === 401) {
            toast.error("Session expired. Please login again.");
            console.warn("Unauthorized! Logging out...");
            useAuthStore.getState().logout();
        }
        return Promise.reject(error);
    }
);

export default api;
