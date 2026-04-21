"use client";

import React from "react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useTranslations, useLocale } from "next-intl";
import { useState, useEffect } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Home, 
  Users, 
  Briefcase, 
  MessageSquare, 
  Bell, 
  Search, 
  User as UserIcon, 
  LogOut, 
  Settings, 
  HelpCircle, 
  ChevronDown,
  Menu,
  X,
  Sparkles
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated, user, logoutState, checkAuth } = useAuthStore();
  
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    checkAuth();
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [checkAuth]);

  const switchLocale = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale });
  };

  const navItems = [
    { label: "Home", icon: <Home className="w-5 h-5" />, href: "/" },
    { label: "Network", icon: <Users className="w-5 h-5" />, href: "/network" },
    { label: "Jobs", icon: <Briefcase className="w-5 h-5" />, href: "/jobs" },
    { label: "Messaging", icon: <MessageSquare className="w-5 h-5" />, href: "/messages" },
    { label: "Notifications", icon: <Bell className="w-5 h-5" />, href: "/notifications" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-4 py-3 ${
        scrolled ? "mt-2" : "mt-0"
    }`}>
      <motion.div 
        initial={false}
        animate={{
            backgroundColor: scrolled ? "transparent" : "var(--glass-bg)",
            borderRadius: scrolled ? "24px" : "0px",
            boxShadow: scrolled ? "0 10px 30px -10px rgba(0,0,0,0.15)" : "0 1px 2px 0 rgba(0,0,0,0.05)",
        }}
        className={`max-w-7xl mx-auto glass border-0 overflow-hidden ${
          !scrolled ? "rounded-none border-b border-slate-100 dark:border-slate-800" : ""
        }`}
      >
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo & Search */}
            <div className="flex items-center gap-6 flex-grow max-w-md">
              <Link href="/" className="shrink-0 group">
                 <motion.div 
                   whileHover={{ scale: 1.05 }}
                   whileTap={{ scale: 0.95 }}
                   className="flex items-center gap-3"
                 >
                    <div className="w-10 h-10 bg-slate-900 dark:bg-white rounded-xl flex items-center justify-center shadow-2xl shadow-slate-900/10 group-hover:bg-purple-600 transition-all text-white dark:text-slate-900">
                        <Sparkles className="w-5 h-5" />
                    </div>
                    <span className="text-slate-900 dark:text-white font-black text-xl tracking-tighter hidden md:block">Aura AI</span>
                 </motion.div>
              </Link>
              
              <div className="hidden sm:flex items-center bg-slate-100/40 dark:bg-slate-800/40 hover:bg-slate-100/80 dark:hover:bg-slate-800/80 px-4 py-2 rounded-2xl w-full max-w-[280px] transition-all border border-slate-200/50 dark:border-slate-700/50 focus-within:ring-4 focus-within:ring-purple-500/10 focus-within:border-purple-500/50 group">
                  <Search className="w-4 h-4 text-slate-400 group-hover:text-purple-500 transition-colors" />
                  <input 
                      type="text" 
                      placeholder="Search Intelligence..." 
                      className="bg-transparent border-none outline-none text-[13px] ml-3 w-full text-slate-700 dark:text-slate-200 font-bold placeholder:text-slate-400 placeholder:font-medium" 
                  />
              </div>
            </div>

            {/* Desktop Nav Icons */}
            <div className="hidden lg:flex items-center gap-2">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link 
                    key={item.label} 
                    href={item.href}
                    className={`flex flex-col items-center justify-center min-w-[90px] h-16 relative group px-2`}
                  >
                    <div className={`relative transition-all duration-300 flex flex-col items-center ${
                      isActive ? "text-purple-600" : "text-slate-400 dark:text-slate-500 group-hover:text-slate-900 dark:group-hover:text-white"
                    }`}>
                      <motion.div 
                        whileHover={{ y: -2 }}
                        className="p-1.5 mb-1"
                      >
                        {item.icon}
                        {item.label === "Notifications" && (
                            <span className="absolute top-0 right-0 bg-rose-500 text-white text-[8px] font-black px-1.5 py-0.5 rounded-full border-2 border-white dark:border-slate-900 shadow-lg ring-1 ring-rose-200 dark:ring-rose-900">
                                3
                            </span>
                        )}
                      </motion.div>
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] leading-none opacity-80 group-hover:opacity-100">
                        {item.label}
                      </span>
                    </div>

                    {isActive && (
                      <motion.div 
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-6 right-6 h-1 bg-purple-600 rounded-full shadow-[0_0_15px_rgba(147,51,234,0.4)]"
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Profile & Controls */}
            <div className="flex items-center gap-3 border-l border-slate-100 dark:border-slate-800 pl-4 ml-2">
              <ThemeToggle />
              
              <div className="hidden md:flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                {["en", "ru", "tj"].map((loc) => (
                  <button
                    key={loc}
                    onClick={() => switchLocale(loc)}
                    className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all ${
                      locale === loc
                        ? "bg-white dark:bg-slate-700 text-purple-700 dark:text-purple-400 shadow-sm"
                        : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                    }`}
                  >
                    {loc.toUpperCase()}
                  </button>
                ))}
              </div>

              {isAuthenticated ? (
                <div className="relative">
                  <motion.button 
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-2 group p-1 pr-2 hover:bg-slate-50 rounded-2xl transition-all"
                  >
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-100 to-indigo-50 border border-purple-200 flex items-center justify-center shadow-inner">
                        <UserIcon className="w-5 h-5 text-purple-700" />
                    </div>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`} />
                  </motion.button>
                  
                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute top-14 right-0 w-64 glass rounded-[2rem] border border-slate-200 py-3 z-50 overflow-hidden"
                      >
                         <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-4 bg-slate-50/50">
                              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-700 flex items-center justify-center shrink-0 shadow-lg shadow-purple-100">
                                  <span className="text-xl font-black text-white uppercase">{user?.email?.charAt(0)}</span>
                              </div>
                              <div className="overflow-hidden">
                                  <p className="font-black text-slate-900 truncate tracking-tight">{user?.email?.split('@')[0]}</p>
                                  <p className="text-[10px] text-purple-600 font-bold uppercase tracking-wider">{user?.role || "Professional"}</p>
                              </div>
                         </div>
                         
                         <div className="p-2 space-y-1">
                            <Link href="/profile/me" className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 font-bold hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-all group">
                                <UserIcon className="w-4 h-4 opacity-50 group-hover:opacity-100" />
                                View Profile
                            </Link>
                            <Link href="/settings" className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 font-bold hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-all group">
                                <Settings className="w-4 h-4 opacity-50 group-hover:opacity-100" />
                                Settings
                            </Link>
                            <Link href="/help" className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 font-bold hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-all group">
                                <HelpCircle className="w-4 h-4 opacity-50 group-hover:opacity-100" />
                                Help Center
                            </Link>
                            <div className="h-px bg-slate-100 my-1 mx-4" />
                            <button 
                                onClick={logoutState}
                                className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-rose-600 font-bold hover:bg-rose-50 rounded-xl transition-all group"
                            >
                                <LogOut className="w-4 h-4 opacity-50 group-hover:opacity-100" />
                                Sign Out
                            </button>
                         </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link href="/login" className="px-5 py-2 text-sm font-black text-slate-500 hover:text-slate-900 transition-all uppercase tracking-widest">Login</Link>
                  <Link href="/register" className="px-6 py-2 bg-slate-900 text-white text-xs font-black rounded-xl hover:bg-purple-700 shadow-lg shadow-slate-200 transition-all uppercase tracking-[0.1em]">Join</Link>
                </div>
              )}

              {/* Mobile Menu Toggle */}
              <button 
                className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>

          </div>
        </div>
        
        {/* Mobile Menu */}
        <AnimatePresence>
            {mobileMenuOpen && (
                <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="lg:hidden border-t border-slate-100 bg-white"
                >
                    <div className="p-4 grid grid-cols-2 gap-2">
                        {navItems.map((item) => (
                            <Link 
                                key={item.label}
                                href={item.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 hover:bg-purple-50 hover:text-purple-700 transition-all group"
                            >
                                <div className="text-slate-400 group-hover:text-purple-600">{item.icon}</div>
                                <span className="font-black text-xs uppercase tracking-widest">{item.label}</span>
                            </Link>
                        ))}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
      </motion.div>
    </nav>
  );
}
