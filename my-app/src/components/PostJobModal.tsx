"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/api/client";
import { useAuthStore } from "@/store/useAuthStore";
import { X, Briefcase, MapPin, DollarSign, FileText, CheckCircle2, AlertCircle, Loader2, Sparkles, UserPlus } from "lucide-react";
import { JobCreatePayload } from "@/types/job";

interface PostJobModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CATEGORIES = [
  { id: 1, name: "Technology & Engineering" },
  { id: 2, name: "Design & Creative" },
  { id: 3, name: "Marketing & Sales" },
  { id: 4, name: "Education & Non-profit" },
  { id: 5, name: "Management & HR" },
];

export default function PostJobModal({ isOpen, onClose }: PostJobModalProps) {
  const queryClient = useQueryClient();
  const { user } = useAuthStore();
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState("");
  
  const { register, handleSubmit, reset } = useForm<JobCreatePayload>({
    defaultValues: {
      jobType: "FullTime",
      experienceLevel: "Junior",
      organizationId: 1,
      experienceRequired: 1,
      categoryId: 1
    }
  });

  const mutation = useMutation({
    mutationFn: async (data: JobCreatePayload) => {
      setApiError("");
      const payload = {
        ...data,
        salaryMin: Number(data.salaryMin),
        salaryMax: Number(data.salaryMax),
        experienceRequired: Number(data.experienceRequired),
        organizationId: Number(data.organizationId),
        categoryId: Number(data.categoryId)
      };
      const res = await apiClient.post("/Job", payload);
      return res.data;
    },
    onSuccess: () => {
      setSuccess(true);
      queryClient.invalidateQueries({ queryKey: ["jobs-list"] });
      setTimeout(() => {
        setSuccess(false);
        reset();
        onClose();
      }, 2500);
    },
    onError: (err: unknown) => {
      const error = err as any; // eslint-disable-line @typescript-eslint/no-explicit-any
      let msg = error?.response?.data?.description?.[0];
      
      if (error?.response?.status === 403) {
        msg = "Forbidden: Only users registered as 'Recruiter' can post jobs. Your current role does not have this permission.";
      } else if (!msg && error?.response?.data?.errors) {
        const errorEntries = Object.entries(error.response.data.errors);
        if (errorEntries.length > 0) {
          const [field, messages] = errorEntries[0];
          msg = `${field}: ${(messages as string[])[0]}`;
        }
      }
      
      setApiError(msg || error?.response?.data?.message || error?.message || "Something went wrong. Please check your data.");
    }
  });

  const onSubmit = (data: JobCreatePayload) => {
    mutation.mutate(data);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/50"
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-purple-700 p-8 text-white">
              <button 
                onClick={onClose}
                className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-all"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center shadow-lg border border-white/30">
                  <Briefcase className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-3xl font-black tracking-tight leading-none mb-2">Publish Vacancy</h2>
                  <div className="flex items-center gap-2 text-purple-100/80 text-[10px] uppercase font-black tracking-widest">
                    <Sparkles className="w-3 h-3" />
                    Reach the best talent in Tajikistan
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-8 max-h-[70vh] overflow-y-auto scrollbar-hide">
              {user?.role !== "Recruiter" ? (
                /* Permission Guard for Candidates */
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center py-10 text-center"
                >
                  <div className="w-20 h-20 bg-amber-50 rounded-[2rem] flex items-center justify-center text-amber-600 mb-6 border border-amber-100 shadow-sm relative">
                    <UserPlus className="w-10 h-10" />
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center text-white text-[10px] font-black italic">!</div>
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 leading-none mb-3">Recruiter Profile Required</h3>
                  <p className="text-slate-500 font-medium max-w-md mx-auto text-sm leading-relaxed mb-8">
                    To maintain the quality of our network, posting jobs is strictly reserved for professional <span className="text-purple-600 font-bold">Recruiter</span> accounts.
                  </p>
                  
                  <div className="flex flex-col w-full gap-3">
                    <button 
                      onClick={onClose}
                      className="w-full py-4 px-6 bg-slate-900 text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-purple-700 transition-all shadow-xl shadow-slate-200"
                    >
                      I Understand
                    </button>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                      Current Role: <span className="text-amber-600">{user?.role || "Visitor"}</span>
                    </p>
                  </div>
                </motion.div>
              ) : success ? (
                /* Success State */
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="w-24 h-24 bg-emerald-50 rounded-[2.2rem] flex items-center justify-center text-emerald-600 mb-6 border border-emerald-100 shadow-inner">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>
                  <h3 className="text-3xl font-black text-slate-900 leading-none mb-2 tracking-tight">Job Published!</h3>
                  <p className="text-slate-500 font-bold uppercase text-[11px] tracking-[0.1em]">Redirecting back to dashboard...</p>
                </motion.div>
              ) : (
                /* The Form */
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                  {apiError && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="p-5 bg-rose-50 border border-rose-100 rounded-3xl flex gap-4 items-center shadow-sm"
                    >
                      <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center text-rose-600 shrink-0">
                        <AlertCircle className="w-5 h-5" />
                      </div>
                      <p className="text-[11px] font-black text-rose-700 uppercase leading-relaxed tracking-tight">
                        {apiError}
                      </p>
                    </motion.div>
                  )}

                  <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Job Title</label>
                        <input 
                          {...register("title", { required: true })}
                          placeholder="e.g. Senior Product Designer"
                          className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-purple-200 focus:bg-white focus:border-purple-300 transition-all font-bold text-sm text-slate-700 placeholder:text-slate-300"
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Location</label>
                        <div className="relative">
                          <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input 
                            {...register("location", { required: true })}
                            placeholder="Dushanbe (Remote Friendly)"
                            className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-purple-200 focus:bg-white focus:border-purple-300 transition-all font-bold text-sm text-slate-700 placeholder:text-slate-300"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Job Description</label>
                      <div className="relative">
                        <FileText className="absolute left-5 top-5 w-4 h-4 text-slate-400" />
                        <textarea 
                          {...register("description", { required: true })}
                          rows={4}
                          placeholder="What makes this role unique? Mention key tech stack and requirements..."
                          className="w-full pl-12 pr-6 py-5 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-purple-200 focus:bg-white focus:border-purple-300 transition-all font-bold text-sm text-slate-700 placeholder:text-slate-300 resize-none min-h-[150px]"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 p-6 bg-slate-50/50 border border-slate-100 rounded-[2rem]">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Monthly Salary (Min $)</label>
                        <div className="relative">
                          <DollarSign className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-600" />
                          <input 
                            {...register("salaryMin", { required: true })}
                            type="number"
                            className="w-full pl-12 pr-6 py-4 bg-white border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-purple-200 transition-all font-black text-sm text-slate-900"
                          />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Monthly Salary (Max $)</label>
                        <div className="relative">
                          <DollarSign className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-600" />
                          <input 
                            {...register("salaryMax", { required: true })}
                            type="number"
                            className="w-full pl-12 pr-6 py-4 bg-white border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-purple-200 transition-all font-black text-sm text-slate-900"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Type</label>
                        <select {...register("jobType")} className="w-full px-5 py-4 bg-slate-100/50 border-none rounded-2xl font-bold text-xs appearance-none focus:ring-2 focus:ring-purple-200">
                          <option value="FullTime">Full Time</option>
                          <option value="PartTime">Part Time</option>
                          <option value="Remote">Remote</option>
                          <option value="Hybrid">Hybrid</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Level</label>
                        <select {...register("experienceLevel")} className="w-full px-5 py-4 bg-slate-100/50 border-none rounded-2xl font-bold text-xs appearance-none focus:ring-2 focus:ring-purple-200">
                          <option value="Junior">Junior</option>
                          <option value="Middle">Middle</option>
                          <option value="Senior">Senior</option>
                        </select>
                      </div>
                      <div className="hidden md:block space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Category</label>
                        <select {...register("categoryId")} className="w-full px-5 py-4 bg-slate-100/50 border-none rounded-2xl font-bold text-xs appearance-none focus:ring-2 focus:ring-purple-200">
                          {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={mutation.isPending}
                    className="group relative w-full py-6 px-4 bg-slate-900 text-white text-[12px] font-black rounded-2xl hover:bg-purple-700 transition-all shadow-2xl shadow-slate-200 uppercase tracking-[0.2em] flex items-center justify-center gap-3 disabled:opacity-70 overflow-hidden"
                  >
                    <div className="absolute inset-0 w-full h-full animate-shimmer opacity-10 pointer-events-none" />
                    {mutation.isPending ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Analyzing and Deploying...
                      </>
                    ) : (
                      <>
                        Deploy Vacancy 
                        <span className="p-1 bg-white/20 rounded-lg group-hover:translate-x-1 transition-transform">🚀</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
