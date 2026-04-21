"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/api/client";
import ProtectedRoute from "@/components/ProtectedRoute";
import { Sparkles, Users } from "lucide-react";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@/i18n/navigation";

export default function NetworkPage() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [connectStatus, setConnectStatus] = React.useState<Record<number, string>>({});

  const connectMutation = useMutation({
    mutationFn: async (userId: number) => {
        return apiClient.post(`/Connection/send/${userId}`);
    },
    onSuccess: (_, userId) => {
        setConnectStatus(prev => ({ ...prev, [userId]: "Pending" }));
    }
  });

  const startConversationMutation = useMutation({
    mutationFn: async (otherUserId: number) => {
        return apiClient.post("/Conversation", { otherUserId });
    },
    onSuccess: () => {
        router.push("/messages");
    }
  });

  const handleConnect = (userId: number) => {
      setConnectStatus(prev => ({ ...prev, [userId]: "Sending..." }));
      connectMutation.mutate(userId);
  };

  const { data: connections, isLoading } = useQuery({
    queryKey: ["my-network"],
    queryFn: async () => {
      const { data } = await apiClient.get("/Connection/my");
      return data.data || [];
    },
  });

  const MOCK_SUGGESTIONS = [
      { id: 1, name: "Farrukh Umarov", role: "CTO at Alif Tech", connections: 12 },
      { id: 2, name: "Dilshod Sharifi", role: "Product Manager", connections: 45 },
      { id: 3, name: "Sitora Amonova", role: "AI Researcher", connections: 8 }
  ];

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-mesh pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col lg:flex-row gap-10 items-start">
            
            {/* Left Sidebar */}
            <aside className="w-full lg:w-[340px] shrink-0 space-y-6 sticky top-32">
                <div className="premium-card p-8 border-white/40">
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-10">Neural Network</h3>
                    <div className="space-y-6">
                        <div className="flex justify-between items-center group cursor-pointer">
                            <span className="text-sm font-bold text-slate-600 group-hover:text-purple-700 transition-colors">Total Connections</span>
                            <span className="text-[15px] font-black text-slate-900 leading-none">1,245</span>
                        </div>
                        <div className="flex justify-between items-center group cursor-pointer">
                            <span className="text-sm font-bold text-slate-600 group-hover:text-purple-700 transition-colors">Verified Contacts</span>
                            <span className="text-[15px] font-black text-slate-900 leading-none">342</span>
                        </div>
                        <div className="flex justify-between items-center group cursor-pointer">
                            <span className="text-sm font-bold text-slate-600 group-hover:text-purple-700 transition-colors">Following</span>
                            <span className="text-[15px] font-black text-slate-900 leading-none">85</span>
                        </div>
                        <div className="h-px bg-slate-100 my-4" />
                        <div className="flex justify-between items-center group cursor-pointer">
                            <span className="text-sm font-bold text-slate-600 group-hover:text-purple-700 transition-colors">Intelligence Groups</span>
                            <span className="text-[15px] font-black text-slate-900 leading-none">4</span>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow space-y-8">
                
                {/* Pending Invitations Area */}
                <div className="premium-card px-8 py-5 flex justify-between items-center border-white/60 shadow-purple-500/5">
                    <div className="flex items-center gap-4">
                        <div className="w-2 h-2 rounded-full bg-slate-300" />
                        <span className="text-[13px] font-black text-slate-900 tracking-tight">No pending invitations found.</span>
                    </div>
                    <button className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-purple-600 transition-colors">Manage All</button>
                </div>

                {/* Suggestions Section */}
                <div className="space-y-6">
                    <div className="flex items-center justify-between px-2">
                        <h3 className="text-xl font-black text-slate-900 tracking-tight">Intelligence-Based Discovery</h3>
                        <p className="text-[10px] font-black text-purple-600 uppercase tracking-[0.2em]">Neural Match Active</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 font-[family-name:var(--font-outfit)]">
                        {MOCK_SUGGESTIONS.map(person => (
                            <div key={person.id} className="premium-card flex flex-col items-center p-8 group relative border-white/40">
                                {/* Match Indicator */}
                                <div className="absolute top-4 right-4 animate-aura-pulse rounded-full p-0.5">
                                    <div className="px-2 py-0.5 glass rounded-full flex items-center gap-1 border-purple-100">
                                         <Sparkles className="w-2 h-2 text-purple-600" />
                                         <span className="text-[8px] font-black text-purple-600 tracking-widest">98% Match</span>
                                    </div>
                                </div>

                                <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-br from-slate-900 to-indigo-950 opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-0"></div>
                                
                                <div className="z-10 w-24 h-24 rounded-[2rem] bg-white border-2 border-white overflow-hidden shadow-2xl mb-6 mt-2 flex items-center justify-center font-black text-slate-900 text-4xl shadow-slate-200 transition-all duration-700 group-hover:scale-110 group-hover:shadow-purple-500/20 group-hover:text-purple-700">
                                    {person.name.charAt(0)}
                                </div>
                                
                                <div className="relative z-10 text-center">
                                    <h4 className="font-black text-slate-900 group-hover:text-purple-700 transition-colors text-lg tracking-tighter leading-none">{person.name}</h4>
                                    <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest mt-2">{person.role}</p>
                                    <p className="text-[10px] text-slate-400 font-bold mt-4 flex items-center justify-center gap-2">
                                        <Users className="w-3 h-3" />
                                        {person.connections} Neural Links
                                    </p>
                                </div>
                                
                                <div className="flex flex-col gap-2 w-full mt-10 relative z-10">
                                    <button 
                                        onClick={() => handleConnect(person.id)}
                                        disabled={connectStatus[person.id] === "Pending" || connectStatus[person.id] === "Sending..."}
                                        className="btn-aura w-full text-[10px] py-4"
                                    >
                                        {connectStatus[person.id] || "Establish Link"}
                                    </button>
                                    <button 
                                        onClick={() => startConversationMutation.mutate(person.id)}
                                        className="w-full py-4 glass border-slate-200/50 text-slate-600 font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-slate-50 transition-all active:scale-95"
                                    >
                                        Direct Message
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

          </div>

        </div>
      </div>
    </ProtectedRoute>
  );
}
