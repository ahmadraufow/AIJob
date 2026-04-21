"use client";

import React from "react";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Search, Sparkles, Zap, Shield, UserCheck } from "lucide-react";

export default function LandingHero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
  };

  return (
    <main className="bg-mesh min-h-screen pt-32 pb-20 overflow-hidden">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Abstract Aura Background */}
        <div className="absolute top-0 right-0 -z-10 w-[800px] h-[800px] bg-gradient-to-br from-purple-500/10 to-indigo-500/10 blur-[150px] rounded-full hero-mask" />
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/50 backdrop-blur-md border border-white/20 shadow-sm mb-10">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">The Intelligence Layer for Careers</span>
          </motion.div>
          
          {/* Main Heading */}
          <motion.h1 
            variants={itemVariants}
            className="text-7xl lg:text-[7rem] font-black aura-text-gradient mb-8 leading-[0.9] tracking-tighter"
          >
            Your Career,<br />Supercharged by AI.
          </motion.h1>

          {/* Value Prop */}
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-slate-600 max-w-2xl font-medium mb-12 leading-relaxed"
          >
            Aura AI handles the networking, job matching, and CV optimization.<br className="hidden md:block" /> 
            You focus on landing your dream role.
          </motion.p>
          
          {/* Primary Actions */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-5 mb-24">
            <Link href="/register" className="btn-aura px-12 py-6 rounded-3xl group flex items-center gap-3 text-sm">
              Get Your Aura
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="px-12 py-6 bg-white border border-slate-200 text-slate-900 rounded-3xl font-black text-[11px] uppercase tracking-widest hover:bg-slate-50 transition-all shadow-sm active:scale-95">
              Watch Demo
            </button>
          </motion.div>

          {/* Social Proof Elements */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-slate-100 pt-16 w-full max-w-4xl">
            <div className="flex flex-col items-center">
              <span className="text-3xl font-black text-slate-900">12K+</span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Active Candidates</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-black text-slate-900">450+</span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Verified Companies</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-black text-slate-900">98%</span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Match Precision</span>
            </div>
             <div className="flex flex-col items-center">
              <span className="text-3xl font-black text-slate-900">AI-First</span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Core Technology</span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Partnerships */}
      <section className="bg-white/50 backdrop-blur-sm py-32 mt-20 border-y border-slate-100 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/50 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-20">Engineered for Tajikistan&apos;s Elite Network</h2>
          <div className="flex flex-wrap justify-center items-center gap-20 md:gap-32 opacity-20 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
            <div className="text-4xl font-black text-slate-900 italic tracking-tighter">ALIF</div>
            <div className="text-4xl font-black text-slate-900 border-b-8 border-purple-700 leading-none pb-1">TCELL</div>
            <div className="text-4xl font-black text-slate-900 tracking-widest">MEGAFON</div>
            <div className="text-4xl font-black text-white bg-slate-900 px-5 py-1 skew-x-[-12deg]">SPIRE</div>
            <div className="text-4xl font-black text-slate-900 rounded-2xl border-4 border-slate-900 px-5 py-1">HUMO</div>
          </div>
        </div>
      </section>
    </main>
  );
}

