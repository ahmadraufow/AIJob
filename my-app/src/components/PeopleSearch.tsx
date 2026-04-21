"use client";

import React, { useState, useEffect, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiClient } from "@/api/client";
import { Link, useRouter } from "@/i18n/navigation";
import { useAuthStore } from "@/store/useAuthStore";

interface DirectoryEntry {
  id: number;
  fullName: string;
  userName: string;
  email: string;
  role: string;
}

export default function PeopleSearch() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { user } = useAuthStore();

  const { data: members, isLoading } = useQuery<DirectoryEntry[]>({
    queryKey: ["user-directory"],
    queryFn: async () => {
      const { data } = await apiClient.get("/User/directory");
      return data.data || [];
    },
  });

  const startConversationMutation = useMutation({
    mutationFn: async (otherUserId: number) => {
        return apiClient.post("/Conversation", { otherUserId });
    },
    onSuccess: () => {
        router.push("/messages");
    }
  });

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredMembers = query.trim() === "" 
    ? [] 
    : members?.filter(m => 
        (m.fullName?.toLowerCase().includes(query.toLowerCase()) || 
         m.role?.toLowerCase().includes(query.toLowerCase())) &&
        m.id.toString() !== user?.id?.toString()
      ).slice(0, 8) || [];

  return (
    <div className="relative w-full mb-6" ref={containerRef}>
      <div className="premium-card p-2 flex items-center gap-3 group focus-within:ring-2 focus-within:ring-purple-500/20 transition-all">
        <div className="pl-3">
          <svg className="w-5 h-5 text-slate-400 group-focus-within:text-purple-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          placeholder="Search for professionals, roles, or skills..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          className="bg-transparent w-full py-2.5 text-[15px] font-bold text-slate-800 outline-none placeholder:text-slate-400"
        />
      </div>

      {isOpen && query.trim() !== "" && (
        <>
          <div 
            className="fixed inset-0 z-40 bg-slate-900/5 backdrop-blur-[2px]" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full left-0 right-0 mt-2 z-50 animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl shadow-purple-500/10 overflow-hidden">
              <div className="max-h-[400px] overflow-y-auto">
                {isLoading ? (
                  <div className="p-8 text-center">
                      <div className="w-8 h-8 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto mb-2"></div>
                      <p className="text-[10px] uppercase font-black tracking-widest text-slate-400">Searching Directory...</p>
                  </div>
                ) : filteredMembers.length > 0 ? (
                  <div className="divide-y divide-slate-100">
                    {filteredMembers.map((member) => (
                      <div 
                        key={member.id}
                        className="p-4 flex items-center justify-between hover:bg-slate-50 transition-all cursor-pointer group"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center shrink-0 font-black text-white text-sm shadow-md group-hover:scale-105 transition-transform">
                            {member.fullName?.charAt(0) || member.userName?.charAt(0)}
                          </div>
                          <div>
                            <h4 className="text-[14px] font-black text-slate-900 group-hover:text-purple-700 transition-colors">{member.fullName || member.userName}</h4>
                            <p className="text-[11px] text-slate-500 font-bold leading-tight line-clamp-1">{member.role || "Professional Member"}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                           <button 
                             onClick={(e) => {
                               e.stopPropagation();
                               e.preventDefault();
                               setIsOpen(false);
                               setQuery("");
                               startConversationMutation.mutate(member.id);
                             }}
                             className="px-3 py-1.5 bg-purple-50 text-purple-700 font-black text-[10px] uppercase tracking-wider rounded-lg hover:bg-purple-100 transition-all active:scale-95 whitespace-nowrap"
                           >
                             Message
                           </button>
                        </div>
                      </div>
                    ))}
                    <div className="p-3 bg-slate-50/50 text-center">
                      <Link 
                        href="/network" 
                        onClick={() => setIsOpen(false)}
                        className="text-[10px] font-black text-slate-400 hover:text-purple-700 uppercase tracking-widest transition-colors"
                      >
                        View all results in Directory
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="p-8 text-center">
                    <p className="text-[13px] font-bold text-slate-500">No professionals found matching &quot;{query}&quot;</p>
                    <p className="text-[11px] text-slate-400 mt-1">Try searching by name or job title</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
