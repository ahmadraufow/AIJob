"use client";

import React, { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiClient } from "@/api/client";
import ProtectedRoute from "@/components/ProtectedRoute";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MapPin, Briefcase, Filter, Sparkles, PlusCircle, ArrowRight, Loader2 } from "lucide-react";
import JobCard from "@/components/JobCard";
import PostJobModal from "@/components/PostJobModal";
import { Job } from "@/types/job";

export default function JobsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isPostJobOpen, setIsPostJobOpen] = useState(false);
  const [applyStatus, setApplyStatus] = useState<Record<number, string>>({});

  const { data: apiJobs, isLoading, isError } = useQuery<Job[]>({
    queryKey: ["jobs-list"],
    queryFn: async () => {
      const { data } = await apiClient.get("/Job");
      return data.data || [];
    },
    staleTime: 30000,
  });

  const applyMutation = useMutation({
    mutationFn: async (jobId: number) => {
        return apiClient.post("/JobApplication", { jobId });
    },
    onSuccess: (_, jobId) => {
        setApplyStatus(prev => ({ ...prev, [jobId]: "Applied" }));
    },
    onError: (_err: unknown, jobId) => {
        setApplyStatus(prev => ({ ...prev, [jobId]: "Failed" }));
    }
  });

  const handleApply = (jobId: number) => {
      setApplyStatus(prev => ({ ...prev, [jobId]: "Applying..." }));
      applyMutation.mutate(jobId);
  };

  const MOCK_FALLBACKS: Job[] = [
    {
       id: 999,
       organizationId: 1,
       organization: { id: 1, name: "Zypl.ai" },
       title: "Senior Machine Learning Engineer",
       description: "Building the future of credit scoring filters.",
       salaryMin: 3500,
       salaryMax: 5500,
       location: "Dushanbe (Remote Friendly)",
       jobType: "Remote",
       experienceLevel: "Senior",
       experienceRequired: 5,
       categoryId: 1,
       createdAt: new Date().toISOString()
    },
    {
        id: 998,
        organizationId: 2,
        organization: { id: 2, name: "Alif Academy" },
        title: "UX Research Lead",
        description: "Leading user research initiatives in Central Asia.",
        salaryMin: 2000,
        salaryMax: 3500,
        location: "Dushanbe, TJ",
        jobType: "FullTime",
        experienceLevel: "Middle",
        experienceRequired: 3,
        categoryId: 2,
        createdAt: new Date().toISOString()
     }
  ];

  const jobs = apiJobs && apiJobs.length > 0 ? apiJobs : MOCK_FALLBACKS;

  const filteredJobs = jobs.filter(j => 
    j.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    j.organization?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-mesh pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
            >
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/50 border border-white/20 backdrop-blur-md shadow-sm">
                    <Sparkles className="w-4 h-4 text-purple-600" />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Elite Talent Marketplace</span>
                </div>
                <h1 className="text-6xl md:text-7xl font-black aura-text-gradient leading-[0.85] tracking-tighter">
                    Find Your Future<br />in Tajikistan.
                </h1>
                <p className="text-lg text-slate-600 font-medium max-w-xl leading-relaxed">Discover a curated layer of exclusive opportunities in Intelligence, Fintech, and High-Growth industries.</p>
            </motion.div>

            <motion.button 
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsPostJobOpen(true)}
                className="btn-aura px-12 py-6 rounded-[2rem] text-sm shrink-0 flex items-center gap-3 shadow-2xl shadow-purple-500/20"
            >
                Post a Free Job <PlusCircle className="w-5 h-5" />
            </motion.button>
          </div>

          <div className="flex flex-col lg:flex-row gap-10 items-start">
            <aside className="w-full lg:w-[340px] shrink-0 space-y-8 sticky top-32">
                <div className="premium-card p-8 space-y-10 border-white/40">
                    <div>
                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-8 flex items-center gap-3">
                           <Filter className="w-4 h-4" /> Filter Intelligence
                        </h3>
                        
                        <div className="space-y-6">
                            <label className="text-[11px] font-black text-slate-900 uppercase block tracking-widest ml-1">Work Configuration</label>
                            <div className="grid grid-cols-1 gap-2.5">
                                {["Remote", "Full Time", "Hybrid", "Part Time"].map(type => (
                                    <button key={type} className="flex items-center justify-between px-5 py-3 rounded-2xl bg-slate-50 border border-slate-100 text-[13px] font-bold text-slate-500 hover:border-purple-200 hover:bg-purple-50 hover:text-purple-700 transition-all text-left group">
                                        {type}
                                        <div className="w-2 h-2 rounded-full bg-slate-200 group-hover:bg-purple-400 transition-colors" />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <label className="text-[11px] font-black text-slate-900 uppercase block tracking-widest ml-1">Salary Spectrum ($)</label>
                        <div className="flex items-center gap-3">
                            <input type="number" placeholder="Min" className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-[13px] font-bold outline-none focus:ring-4 focus:ring-purple-500/10 focus:border-purple-200 transition-all" />
                            <span className="text-slate-300 font-bold">/</span>
                            <input type="number" placeholder="Max" className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-[13px] font-bold outline-none focus:ring-4 focus:ring-purple-500/10 focus:border-purple-200 transition-all" />
                        </div>
                    </div>
                </div>
            </aside>

            <main className="flex-grow space-y-8">
                {/* Modern Search */}
                <div className="premium-card p-3 shadow-2xl shadow-purple-500/5 focus-within:ring-8 focus-within:ring-purple-500/10 transition-all border-white overflow-visible relative">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 shrink-0 border border-slate-100">
                            <Search className="w-6 h-6" />
                        </div>
                        <input 
                            type="text" 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Engineering at Alif or Designer at Zypl..."
                            className="flex-grow bg-transparent border-none outline-none text-base font-bold text-slate-800 placeholder:text-slate-400"
                        />
                        <button className="hidden sm:block px-10 py-4 bg-slate-900 text-white text-[11px] font-black rounded-2xl hover:bg-purple-700 transition-all shadow-xl shadow-slate-900/10 uppercase tracking-widest">
                            Search
                        </button>
                    </div>
                </div>

                <div className="grid gap-6">
                    {isLoading ? (
                        <div className="premium-card p-24 flex flex-col items-center justify-center gap-6">
                           <div className="w-16 h-16 rounded-full border-4 border-slate-100 border-t-purple-600 animate-spin" />
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Calibrating Opportunities...</p>
                        </div>
                    ) : (
                        <AnimatePresence mode="popLayout">
                            {filteredJobs.length > 0 ? (
                                filteredJobs.map((job, index) => (
                                    <motion.div
                                        key={job.id}
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.05, ease: [0.16, 1, 0.3, 1], duration: 1 }}
                                    >
                                        <JobCard 
                                            job={job} 
                                            onApply={handleApply}
                                            applyStatus={applyStatus[job.id]}
                                        />
                                    </motion.div>
                                ))
                            ) : (
                                <div className="text-center py-32 premium-card border-dashed">
                                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <Briefcase className="w-10 h-10 text-slate-300" />
                                    </div>
                                    <p className="text-slate-400 font-bold uppercase text-[11px] tracking-widest">No matching intelligence found.</p>
                                </div>
                            )}
                        </AnimatePresence>
                    )}
                </div>
            </main>
          </div>
        </div>
      </div>

      <PostJobModal 
        isOpen={isPostJobOpen} 
        onClose={() => setIsPostJobOpen(false)} 
      />
    </ProtectedRoute>
  );
}
