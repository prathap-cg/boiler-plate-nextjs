"use client";

/**
 * Storage Abstraction Utility
 * 
 * Provides a consistent API for local storage, making it easy to swap
 * for other storage engines (like MMKV if moved to React Native).
 * Handles server-side rendering (SSR) by checking for window availability.
 */

export const storage = {
  /**
   * Set a value in storage
   */
  setItem: (key: string, value: any) => {
    if (typeof window === "undefined") return;
    try {
      const stringValue = typeof value === "string" ? value : JSON.stringify(value);
      window.localStorage.setItem(key, stringValue);
    } catch (error) {
      console.error("Error saving to localStorage", error);
    }
  },

  /**
   * Get a value from storage
   */
  getItem: (key: string): any => {
    if (typeof window === "undefined") return null;
    try {
      const item = window.localStorage.getItem(key);
      if (!item) return null;
      
      // Try to parse as JSON, if it fails, return as string
      try {
        return JSON.parse(item);
      } catch {
        return item;
      }
    } catch (error) {
      console.error("Error reading from localStorage", error);
      return null;
    }
  },

  /**
   * Remove a value from storage
   */
  removeItem: (key: string) => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      console.error("Error removing from localStorage", error);
    }
  },

  /**
   * Clear all storage
   */
  clear: () => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.clear();
    } catch (error) {
      console.error("Error clearing localStorage", error);
    }
  },
};
