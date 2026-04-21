"use client";

import React from "react";
import { useTheme } from "@/providers/ThemeProvider";
import { Sun, Moon, Laptop } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();

  return (
    <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-inner">
      <button
        onClick={() => setTheme("light")}
        className={`p-2 rounded-xl transition-all ${
          theme === "light" 
            ? "bg-white dark:bg-slate-700 text-purple-600 shadow-md" 
            : "text-slate-400 hover:text-slate-600"
        }`}
        title="Light Mode"
      >
        <Sun className="w-4 h-4" />
      </button>
      
      <button
        onClick={() => setTheme("dark")}
        className={`p-2 rounded-xl transition-all ${
          theme === "dark" 
            ? "bg-white dark:bg-slate-700 text-purple-600 shadow-md" 
            : "text-slate-400 hover:text-slate-600"
        }`}
        title="Dark Mode"
      >
        <Moon className="w-4 h-4" />
      </button>

      <button
        onClick={() => setTheme("system")}
        className={`p-2 rounded-xl transition-all ${
          theme === "system" 
            ? "bg-white dark:bg-slate-700 text-purple-600 shadow-md" 
            : "text-slate-400 hover:text-slate-600"
        }`}
        title="System Preference"
      >
        <Laptop className="w-4 h-4" />
      </button>
    </div>
  );
}
