"use client";

import React from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { Link } from "@/i18n/navigation";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/api/client";
import { User, Users, Bookmark, Settings, TrendingUp, Cpu } from "lucide-react";

export default function FeedSidebar() {
  const { user } = useAuthStore();

  const { data: profile } = useQuery({
    queryKey: ["my-sidebar-profile", user?.id],
    queryFn: async () => {
        if (!user?.id) return null;
        const { data } = await apiClient.get(`/Profile/by-user/${user.id}`);
        return data.data;
    },
    enabled: !!user?.id
  });

  const name = profile ? `${profile.firstName || ""} ${profile.lastName || ""}`.trim() : user?.email?.split('@')[0];
  const headline = profile?.headline || "Building the future of AI in Tajikistan";
  const avatar = profile?.photoUrl;
  const banner = profile?.backgroundPhotoUrl;

  return (
    <aside className="w-full lg:w-[260px] shrink-0 space-y-6">
      {/* Profile Card */}
      <div className="premium-card">
        {/* Banner Area */}
        <div className="h-20 bg-slate-900 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/30 via-indigo-900/40 to-black" />
            <div className="absolute inset-0 neural-grid opacity-30" />
            {banner && <img src={banner} alt="banner" className="w-full h-full object-cover" />}
        </div>
        
        {/* Profile Info */}
        <div className="px-5 pb-6 text-center -mt-10 relative z-10">
            <div className="flex justify-center mb-4">
                <div className="w-20 h-20 rounded-[2rem] border-[6px] border-white bg-slate-50 overflow-hidden shadow-2xl transition-transform duration-500 hover:scale-105">
                    {avatar ? (
                        <img src={avatar} alt={name} className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-purple-100 to-indigo-50 flex items-center justify-center text-purple-700 font-black text-3xl uppercase">
                            {name?.charAt(0) || "U"}
                        </div>
                    )}
                </div>
            </div>
            <Link href="/profile/me" className="group">
                <h3 className="text-lg font-black text-slate-900 truncate tracking-tight group-hover:text-purple-600 transition-colors">
                    {name}
                </h3>
            </Link>
            <p className="text-[11px] font-bold text-slate-500 mt-2 line-clamp-2 leading-relaxed px-2">
                {headline}
            </p>
        </div>

        {/* Stats */}
        <div className="border-t border-slate-50 py-4 bg-slate-50/30">
            <div className="px-5 py-2 hover:bg-white cursor-pointer flex justify-between items-center group transition-colors">
                <div className="flex items-center gap-3">
                    <Users className="w-4 h-4 text-slate-400 group-hover:text-purple-600 transition-colors" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-900">Network</span>
                </div>
                <span className="text-[11px] font-black text-purple-600">124</span>
            </div>
            <div className="px-5 py-2 hover:bg-white cursor-pointer flex justify-between items-center group transition-colors">
                 <div className="flex items-center gap-3">
                    <TrendingUp className="w-4 h-4 text-slate-400 group-hover:text-purple-600 transition-colors" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-900">Views</span>
                </div>
                <span className="text-[11px] font-black text-purple-600">852</span>
            </div>
        </div>

        {/* Action Items */}
        <div className="border-t border-slate-50 p-3 bg-white">
            <Link href="/bookmarks" className="flex items-center gap-3 px-3 py-3 hover:bg-slate-50 rounded-2xl transition-all group">
                <Bookmark className="w-4 h-4 text-slate-300 group-hover:text-indigo-600" />
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest group-hover:text-slate-900">Saved Items</span>
            </Link>
        </div>
      </div>

      {/* Community/Recent Card */}
      <div className="premium-card p-6 sticky top-24">
          <div className="flex items-center gap-2 mb-6">
              <Cpu className="w-4 h-4 text-purple-600" />
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Neural Channels</p>
          </div>
          <div className="space-y-3">
            {[ "Engineering", "Tajikistan Tech", "Design Systems" ].map(tag => (
                <div key={tag} className="flex items-center gap-3 group cursor-pointer">
                    <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300 font-black group-hover:bg-purple-600 group-hover:text-white transition-all text-sm">#</div>
                    <span className="text-[12px] font-bold text-slate-600 group-hover:text-slate-900 transition-colors">{tag}</span>
                </div>
            ))}
          </div>
          
          <div className="mt-8 pt-6 border-t border-slate-100">
              <button className="w-full py-4 rounded-2xl bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all">
                  Discover Groups
              </button>
          </div>
      </div>
    </aside>
  );
}
