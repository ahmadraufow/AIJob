"use client";

import React from "react";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";
import { Briefcase, MapPin, DollarSign, Clock, ChevronRight, Zap, Sparkles } from "lucide-react";
import { Job } from "@/types/job";

interface JobCardProps {
  job: Job;
  onApply?: (jobId: number) => void;
  applyStatus?: string;
}

export default function JobCard({ job, onApply, applyStatus }: JobCardProps) {
  const formatSalary = (min: number, max: number) => {
    if (min === 0 && max === 0) return "Competitive";
    return `$${min.toLocaleString()} - $${max.toLocaleString()}`;
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Junior": return "bg-emerald-50 text-emerald-600 border-emerald-100";
      case "Middle": return "bg-indigo-50 text-indigo-600 border-indigo-100";
      case "Senior": return "bg-purple-50 text-purple-600 border-purple-100";
      default: return "bg-slate-50 text-slate-600 border-slate-100";
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      className="premium-card p-7 group relative overflow-hidden transition-all duration-700"
    >
      {/* Aura Fit Badge */}
      <div className="absolute top-0 right-0 p-4">
        <div className="px-3 py-1.5 glass rounded-full flex items-center gap-2 border-purple-100 shadow-sm opacity-0 group-hover:opacity-100 transition-all -translate-y-2 group-hover:translate-y-0">
            <Sparkles className="w-3 h-3 text-purple-600" />
            <span className="text-[9px] font-black text-purple-600 uppercase tracking-widest">Aura Match: 92%</span>
        </div>
      </div>

      <div className="flex gap-6">
        <div className="w-20 h-20 rounded-[1.5rem] bg-slate-900 flex items-center justify-center shrink-0 border border-white/20 shadow-2xl text-white font-black text-3xl uppercase transition-transform duration-700 group-hover:scale-105">
          {job.organization?.name?.charAt(0) || "C"}
        </div>

        <div className="flex-grow">
          <div className="flex justify-between items-start mb-2">
            <div>
                <h3 className="text-2xl font-black text-slate-900 leading-none tracking-tight group-hover:text-purple-700 transition-colors">
                {job.title}
                </h3>
                <p className="text-sm font-bold text-slate-500 mt-2 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-purple-600" />
                    {job.organization?.name || "Premium Partner"}
                </p>
            </div>
            {applyStatus && (
                <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl border ${
                    applyStatus === "Applied" ? "bg-emerald-50 text-emerald-600 border-emerald-100" : 
                    applyStatus === "Failed" ? "bg-rose-50 text-rose-600 border-rose-100" : "bg-slate-100 text-slate-600 border-slate-200"
                }`}>
                    {applyStatus}
                </span>
            )}
          </div>
          
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6">
            <p className="text-[13px] font-medium text-slate-400 flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              {job.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
             <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl border ${getLevelColor(job.experienceLevel)}`}>
               {job.experienceLevel}
             </span>
             <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl border bg-slate-50 text-slate-600 border-slate-100">
               {job.jobType}
             </span>
          </div>

          <div className="flex justify-between items-end mt-8 pt-8 border-t border-slate-100/60">
            <div className="space-y-1.5">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Annual Compensation</p>
              <p className="text-2xl font-black text-slate-900 leading-none tracking-tighter">
                {formatSalary(job.salaryMin, job.salaryMax)}
              </p>
            </div>
            
            <div className="flex items-center gap-4">
                <Link href={`/jobs/${job.id}`} className="p-4 text-slate-400 hover:text-purple-700 hover:bg-purple-50 rounded-2xl transition-all border border-transparent hover:border-purple-100">
                    <ChevronRight className="w-6 h-6" />
                </Link>
                <motion.button 
                    whileTap={{ scale: 0.95 }}
                    disabled={applyStatus === "Applied" || applyStatus === "Applying..."}
                    onClick={() => onApply?.(job.id)}
                    className="btn-aura px-10"
                >
                    {applyStatus === "Applying..." ? "Syncing..." : "Quick Apply"}
                </motion.button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

