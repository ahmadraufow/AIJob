"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, MessageSquare, Zap, Target, TrendingUp, Send, Loader2, BrainCircuit } from "lucide-react";
import { aiService } from "@/api/aiService";

interface Message {
  role: "user" | "ai";
  content: string;
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", content: "Hello! I'm Aura. Your career intelligence partner. How can we accelerate your path today?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await aiService.ask({ prompt: userMessage });
      setMessages(prev => [...prev, { role: "ai", content: response.data }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: "ai", content: "Apologies, the neural link is experiencing high latency. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[200]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 40, filter: "blur(20px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.95, y: 40, filter: "blur(20px)" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="absolute bottom-24 right-0 w-[440px] glass rounded-[2.5rem] border-white/40 shadow-[0_32px_128px_rgba(0,0,0,0.15)] overflow-hidden flex flex-col max-h-[700px] z-[201]"
          >
            {/* Neural Core Header */}
            <div className="bg-slate-900 dark:bg-black p-8 text-white relative shrink-0 overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-600 via-indigo-900 to-black" />
                    <div className="absolute top-0 left-0 w-full h-full neural-grid" />
                </div>
                
                <div className="relative z-10 flex items-center gap-5">
                    <div className="relative">
                        <div className="w-14 h-14 bg-white/10 backdrop-blur-2xl rounded-2xl flex items-center justify-center border border-white/20 shadow-inner group overflow-hidden">
                            <BrainCircuit className="w-7 h-7 text-purple-400 animate-aura-pulse" />
                            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-transparent animate-shimmer" />
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-slate-900 dark:border-black animate-pulse" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-black tracking-tighter leading-none aura-text-glow">Aura Intelligence</h3>
                        <p className="text-purple-300 text-[10px] font-black uppercase tracking-[0.25em] mt-2 opacity-70 flex items-center gap-2">
                          <Zap className="w-3 h-3 fill-purple-400 text-purple-400" />
                          Neural Stream Synchronized
                        </p>
                    </div>
                </div>
                <button 
                    onClick={() => setIsOpen(false)}
                    className="absolute top-8 right-8 p-2.5 hover:bg-white/10 rounded-2xl transition-all border border-transparent hover:border-white/10 active:scale-90"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>
            
            {/* Chat Body */}
            <div className="flex-grow overflow-y-auto p-8 space-y-6 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl min-h-[400px] neural-grid">
                {messages.map((msg, i) => (
                    <motion.div 
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ delay: i * 0.05 }}
                        key={i} 
                        className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                        <div className={`max-w-[85%] p-5 rounded-[2rem] text-[14px] font-semibold leading-relaxed shadow-sm transition-all ${
                            msg.role === "user" 
                            ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-tr-none shadow-xl shadow-slate-200 dark:shadow-none" 
                            : "bg-white/90 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 rounded-tl-none border border-white/80 dark:border-white/10"
                        }`}>
                            {msg.content}
                            {msg.role === "ai" && (
                                <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-700 flex gap-4">
                                    <button className="text-[10px] font-black text-purple-600 dark:text-purple-400 uppercase tracking-widest hover:opacity-100 opacity-60 transition-opacity">Analyze My CV</button>
                                    <button className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:opacity-100 opacity-60 transition-opacity">Find Jobs</button>
                                </div>
                            )}
                        </div>
                    </motion.div>
                ))}
                {isLoading && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                        <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-md p-5 rounded-3xl rounded-tl-none flex items-center gap-4 border border-white dark:border-white/10 shadow-sm">
                            <div className="flex gap-1.5">
                                <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-purple-600 rounded-full" />
                                <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-purple-400 rounded-full" />
                                <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-purple-200 rounded-full" />
                            </div>
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Neural Processing...</span>
                        </div>
                    </motion.div>
                )}
                <div ref={chatEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-6 bg-white/90 dark:bg-slate-950/90 backdrop-blur-2xl border-t border-slate-100 dark:border-slate-800 shrink-0">
                <div className="relative flex items-center">
                    <input 
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleSend()}
                        placeholder="Inquire with Aura AI..."
                        className="w-full py-5 pl-7 pr-16 bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-3xl text-[14px] font-bold focus:outline-none focus:ring-8 focus:ring-purple-500/5 focus:border-purple-500/50 transition-all placeholder:text-slate-400 text-slate-900 dark:text-white"
                    />
                    <button 
                        onClick={handleSend}
                        disabled={!input.trim() || isLoading}
                        className="absolute right-2.5 p-3.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl hover:bg-purple-600 dark:hover:bg-purple-400 transition-all disabled:opacity-50 disabled:grayscale shadow-xl active:scale-90"
                    >
                        <Send className="w-5 h-5" />
                    </button>
                </div>
                <div className="flex items-center justify-center gap-4 mt-5">
                    <span className="h-px w-8 bg-slate-100 dark:bg-slate-800" />
                    <p className="text-[9px] text-slate-400 font-black uppercase tracking-[0.25em]">
                        Advanced Career Intelligence
                    </p>
                    <span className="h-px w-8 bg-slate-100 dark:bg-slate-800" />
                </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        animate={!isOpen ? { 
            boxShadow: ["0 0 0 0 rgba(124, 58, 237, 0.4)", "0 0 0 25px rgba(124, 58, 237, 0)"],
            translateY: [0, -4, 0]
        } : {}}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.05, rotate: 2 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-20 h-20 bg-slate-900 text-white rounded-[2rem] shadow-[0_24px_48px_rgba(124,58,237,0.3)] flex items-center justify-center group relative overflow-hidden border border-white/10"
      >
        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-purple-600 via-indigo-700 to-black opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <div className="absolute top-0 left-0 w-full h-full animate-shimmer opacity-20" />
        
        {isOpen ? <X className="relative z-10 w-8 h-8" /> : <Sparkles className="relative z-10 w-9 h-9 text-purple-300" />}
        
        {!isOpen && (
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-purple-500/20 blur-[40px] rounded-full animate-pulse" />
            </div>
        )}
      </motion.button>
    </div>
  );
}
