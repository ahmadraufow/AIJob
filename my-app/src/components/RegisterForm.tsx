"use client";

import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { Link, useRouter } from "@/i18n/navigation";
import { useState } from "react";
import { apiClient } from "@/api/client";
import { useAuthStore } from "@/store/useAuthStore";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, Lock, Phone, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

interface RegisterData {
  fullName: string;
  email: string;
  password: string;
  phoneNumber: string;
  role: string;
  userName?: string;
}

interface RegisterFormProps {
  t: {
    register: string;
    fullName: string;
    email: string;
    password: string;
    phoneNumber: string;
    role: string;
    signUp: string;
    haveAccount: string;
    signIn: string;
    loading: string;
    error: string;
    success: string;
  };
}

export default function RegisterForm({ t }: RegisterFormProps) {
  const router = useRouter();
  const { loginState } = useAuthStore();
  const [apiError, setApiError] = useState("");
  const { register: formRegister, handleSubmit } = useForm<RegisterData>({
    defaultValues: { role: "Candidate" },
  });

  const mutation = useMutation({
    mutationFn: async (data: RegisterData) => {
      setApiError("");
      const payload = {
        ...data,
        userName: data.email.split("@")[0], // Derive userName from email
      };
      const res = await apiClient.post("/Auth/register", payload);
      return res.data;
    },
    onSuccess: async (_, variables) => {
      try {
        // Automatic Login after registration
        const loginRes = await apiClient.post("/Auth/login", {
            email: variables.email,
            password: variables.password
        });
        
        const token = loginRes.data?.data?.token || loginRes.data?.token;
        const refreshToken = loginRes.data?.data?.refreshToken || loginRes.data?.refreshToken;

        if (token) {
            loginState(token, refreshToken || "");
            router.push("/jobs");
        } else {
            router.push("/login");
        }
      } catch (_e) {
        // Fallback to login page if auto-login fails
        router.push("/login");
      }
    },
    onError: (err: unknown) => {
      const error = err as any; // eslint-disable-line @typescript-eslint/no-explicit-any
      // 1. Identify standard description format
      let msg = error?.response?.data?.description?.[0];

      // 2. Handle ASP.NET Core Validation Errors (errors: { "Field": ["Error"] })
      if (!msg && error?.response?.data?.errors) {
        const errorEntries = Object.entries(error.response.data.errors);
        if (errorEntries.length > 0) {
          const [field, messages] = errorEntries[0];
          msg = `${field}: ${(messages as string[])[0]}`;
        }
      }

      setApiError(msg || error?.response?.data?.message || error?.message || t.error);
    },
  });

  const onSubmit = (data: RegisterData) => {
    mutation.mutate(data);
  };

  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-mesh">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "circOut" }}
        className="w-full max-w-md space-y-8 bg-white/70 backdrop-blur-xl p-8 sm:p-10 rounded-[2.5rem] shadow-2xl shadow-purple-500/5 border border-white/50 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600" />
        
        <div className="text-center space-y-2">
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-16 h-16 bg-gradient-to-tr from-purple-100 to-indigo-50 border border-purple-200 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner"
          >
            <User className="w-8 h-8 text-purple-700" />
          </motion.div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">{t.register}</h2>
          <p className="text-slate-500 text-[11px] font-bold uppercase tracking-[0.2em]">Join the elite community</p>
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-purple-600 transition-colors" />
              <input
                {...formRegister("fullName", { required: true })}
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-purple-200 focus:bg-white focus:border-purple-300 transition-all font-bold text-sm text-slate-700 placeholder:text-slate-400"
                placeholder={t.fullName}
              />
            </div>

            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-purple-600 transition-colors" />
              <input
                {...formRegister("email", { required: true })}
                type="email"
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-purple-200 focus:bg-white focus:border-purple-300 transition-all font-bold text-sm text-slate-700 placeholder:text-slate-400"
                placeholder={t.email}
              />
            </div>

            <div className="relative group">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-purple-600 transition-colors" />
              <input
                {...formRegister("phoneNumber", { required: true })}
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-purple-200 focus:bg-white focus:border-purple-300 transition-all font-bold text-sm text-slate-700 placeholder:text-slate-400"
                placeholder={t.phoneNumber}
              />
            </div>

            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-purple-600 transition-colors" />
              <input
                {...formRegister("password", { required: true })}
                type="password"
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-purple-200 focus:bg-white focus:border-purple-300 transition-all font-bold text-sm text-slate-700 placeholder:text-slate-400"
                placeholder={t.password}
              />
            </div>

            <div className="grid grid-cols-2 gap-3 p-1 bg-slate-100 rounded-2xl">
              {["Candidate", "Recruiter"].map((role) => (
                <label key={role} className="cursor-pointer">
                  <input
                    {...formRegister("role")}
                    type="radio"
                    value={role}
                    className="peer hidden"
                  />
                  <div className="py-2.5 text-center text-[10px] font-black uppercase tracking-widest rounded-xl transition-all peer-checked:bg-white peer-checked:text-purple-700 peer-checked:shadow-sm text-slate-400">
                    {role}
                  </div>
                </label>
              ))}
            </div>
          </div>

          <AnimatePresence>
            {apiError && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex gap-3 items-center"
              >
                <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />
                <p className="text-[11px] font-black text-rose-600 uppercase tracking-tight">{apiError}</p>
              </motion.div>
            )}
            
            {mutation.isSuccess && (
               <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex gap-3 items-center"
               >
                 <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                 <p className="text-[11px] font-black text-emerald-600 uppercase tracking-tight">{t.success}</p>
               </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={mutation.isPending}
            className="group relative w-full flex justify-center py-5 px-4 border border-transparent text-xs font-black rounded-2xl text-white bg-slate-900 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-all uppercase tracking-[0.2em] shadow-xl shadow-slate-200 disabled:opacity-50 overflow-hidden"
          >
            <div className="absolute inset-0 w-full h-full animate-shimmer opacity-20" />
            <span className="relative z-10 flex items-center gap-2">
                {mutation.isPending ? t.loading : t.signUp}
                {!mutation.isPending && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
            </span>
          </button>

          <div className="text-center pt-2">
            <p className="text-xs font-bold text-slate-500">
              {t.haveAccount}{" "}
              <Link href="/login" className="text-purple-600 hover:text-purple-800 font-black uppercase tracking-widest text-[10px]">
                {t.signIn}
              </Link>
            </p>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
