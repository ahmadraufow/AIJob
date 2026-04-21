"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/api/client";
import { useAuthStore } from "@/store/useAuthStore";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useState } from "react";

interface Profile {
  id: number;
  userId: number;
  firstName: string;
  lastName: string;
  headline: string;
  about: string;
  location: string;
  photoUrl: string;
  backgroundPhotoUrl: string;
}

export default function ProfilePage() {
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<Profile>>({});

  const { data: profile, isLoading } = useQuery({
    queryKey: ["my-profile", user?.id],
    queryFn: async () => {
      if (!user?.id) return null;
      const { data } = await apiClient.get(`/Profile/by-user/${user.id}`);
      return data.data;
    },
    enabled: !!user?.id
  });

  const updateProfileMutation = useMutation({
    mutationFn: async (updatedData: Partial<Profile>) => {
        if (!profile?.id) {
            // If no profile exists, create one
            return apiClient.post("/Profile", { ...updatedData, userId: user?.id });
        }
        // Strict fields for PUT
        const putData = {
            id: profile.id,
            firstName: updatedData.firstName || profile.firstName,
            lastName: updatedData.lastName || profile.lastName,
            headline: updatedData.headline || profile.headline,
            about: updatedData.about || profile.about,
            location: updatedData.location || profile.location,
            photoUrl: updatedData.photoUrl || profile.photoUrl,
            backgroundPhotoUrl: updatedData.backgroundPhotoUrl || profile.backgroundPhotoUrl
        };
        return apiClient.put(`/Profile/${profile.id}`, putData);
    },
    onSuccess: () => {
        setIsEditing(false);
        queryClient.invalidateQueries({ queryKey: ["my-profile"] });
        queryClient.invalidateQueries({ queryKey: ["my-sidebar-profile"] });
    }
  });

  const handleEdit = () => {
      setFormData(profile || { 
          firstName: "", 
          lastName: "", 
          headline: "", 
          location: "", 
          about: "" 
      });
      setIsEditing(true);
  };

  const handleSave = () => {
      updateProfileMutation.mutate(formData);
  };

  const name = profile ? `${profile.firstName || ""} ${profile.lastName || ""}`.trim() : user?.email?.split('@')[0];

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-mesh pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col lg:flex-row gap-6">
            
            {/* Main Profile Area */}
            <main className="flex-grow space-y-4">
              
              {/* Header Card */}
              <div className="premium-card overflow-hidden">
                 <div className="h-56 bg-gradient-to-br from-slate-800 to-slate-900 relative overflow-hidden">
                    {profile?.backgroundPhotoUrl ? (
                         <img src={profile.backgroundPhotoUrl} alt="Banner" className="w-full h-full object-cover" />
                    ) : (
                        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                    )}
                    <button onClick={handleEdit} className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full border border-white/30 text-white hover:bg-white/30 transition-all shadow-xl">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                    </button>
                 </div>
                 <div className="px-8 pb-8">
                    <div className="relative -mt-24 mb-6">
                        <div className="w-44 h-44 rounded-3xl border-8 border-white bg-white shadow-2xl overflow-hidden flex items-center justify-center text-6xl font-black text-slate-800 uppercase shadow-slate-900/10">
                            {profile?.photoUrl ? (
                                <img src={profile.photoUrl} alt="Avatar" className="w-full h-full object-cover" />
                            ) : (
                                name?.charAt(0)
                            )}
                        </div>
                    </div>
                    
                    {isEditing ? (
                        <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                             <div className="grid grid-cols-2 gap-4">
                                <input 
                                    className="px-4 py-2 border border-slate-200 rounded-xl outline-none focus:border-purple-500 font-bold text-sm bg-slate-50"
                                    placeholder="First Name"
                                    value={formData.firstName || ""}
                                    onChange={e => setFormData({...formData, firstName: e.target.value})}
                                />
                                <input 
                                    className="px-4 py-2 border border-slate-200 rounded-xl outline-none focus:border-purple-500 font-bold text-sm bg-slate-50"
                                    placeholder="Last Name"
                                    value={formData.lastName || ""}
                                    onChange={e => setFormData({...formData, lastName: e.target.value})}
                                />
                             </div>
                             <input 
                                className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:border-purple-500 font-bold text-sm bg-slate-50"
                                placeholder="Headline (e.g. Senior Developer)"
                                value={formData.headline || ""}
                                onChange={e => setFormData({...formData, headline: e.target.value})}
                             />
                             <input 
                                className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:border-purple-500 font-bold text-sm bg-slate-50"
                                placeholder="Location"
                                value={formData.location || ""}
                                onChange={e => setFormData({...formData, location: e.target.value})}
                             />
                             <div className="flex gap-2 justify-end pt-2">
                                <button onClick={() => setIsEditing(false)} className="px-6 py-2 text-slate-500 font-black text-[11px] hover:bg-slate-100 rounded-full transition-all uppercase tracking-widest">Cancel</button>
                                <button onClick={handleSave} className="px-8 py-2 bg-purple-700 text-white font-black text-[11px] rounded-full shadow-lg shadow-purple-200 hover:bg-purple-800 transition-all active:scale-95 uppercase tracking-widest">Save Changes</button>
                             </div>
                        </div>
                    ) : (
                        <div className="flex justify-between items-start">
                            <div>
                                <h1 className="text-3xl font-black text-slate-900 tracking-tight">{isLoading ? "Loading..." : name}</h1>
                                <p className="text-lg text-slate-600 font-bold mt-1 leading-tight">{profile?.headline || "Senior Professional Member"}</p>
                                <div className="flex items-center gap-2 mt-3 text-[13px] text-slate-500 font-bold">
                                    <span className="flex items-center gap-1">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z" /></svg>
                                        {profile?.location || "Dushanbe, Tajikistan"}
                                    </span>
                                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full"></span>
                                    <button className="text-purple-700 font-black hover:underline tracking-tight">Contact information</button>
                                </div>
                                <div className="flex items-center gap-2 mt-4">
                                    <span className="text-sm font-black text-purple-700 hover:text-purple-900 cursor-pointer underline-offset-4 hover:underline tracking-tight">1,245 connections</span>
                                </div>
                            </div>
                        </div>
                    )}
                 </div>
              </div>

              {/* About Card */}
              <div className="premium-card p-8">
                  <div className="flex justify-between items-center mb-6">
                      <h2 className="text-xl font-black text-slate-900 tracking-tight">About</h2>
                      <button onClick={handleEdit} className="text-slate-400 hover:bg-slate-50 p-2 rounded-full transition-all">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                      </button>
                  </div>
                  {isEditing ? (
                      <textarea 
                        className="w-full px-5 py-4 border border-slate-200 rounded-2xl outline-none focus:border-purple-500 font-medium text-slate-700 min-h-[150px] transition-all shadow-inner bg-slate-50"
                        value={formData.about || ""}
                        onChange={e => setFormData({...formData, about: e.target.value})}
                        placeholder="Share your professional journey..."
                      />
                  ) : (
                    <p className="text-base text-slate-700 leading-relaxed font-medium">
                        {profile?.about || "I am a results-driven professional with a passion for software engineering and problem-solving. Currently dedicated to scaling professional networking in Tajikistan through innovative AI solutions."}
                    </p>
                  )}
              </div>

            </main>

            {/* Right Sidebar */}
            <aside className="hidden lg:block w-[300px] space-y-4">
                <div className="premium-card p-5">
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest">Profile language</h4>
                        <button className="text-slate-400 p-1 hover:bg-slate-50 rounded-full transition-all"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z" /></svg></button>
                    </div>
                    <p className="text-sm text-slate-700 font-bold uppercase tracking-tight">English</p>
                </div>
                
                <div className="premium-card p-5 sticky top-24">
                    <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-6">People also viewed</h4>
                    <div className="space-y-6">
                        {[
                            { name: "Farrukh Umarov", role: "CTO at Alif Tech" },
                            { name: "Manuchehr Karimov", role: "Head of Design" }
                        ].map(person => (
                            <div key={person.name} className="flex gap-3 items-center group cursor-pointer">
                                <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center shrink-0 font-black text-white text-xs shadow-lg group-hover:scale-105 transition-transform">{person.name.charAt(0)}</div>
                                <div>
                                    <h5 className="text-[14px] font-black text-slate-900 group-hover:text-purple-700 transition-colors tracking-tight">{person.name}</h5>
                                    <p className="text-[11px] text-slate-400 font-bold uppercase tracking-tight line-clamp-1">{person.role}</p>
                                    <button className="mt-2 text-[10px] items-center gap-1 font-black bg-slate-50 border border-slate-200 px-3 py-1 rounded-full text-slate-600 hover:bg-white hover:border-purple-300 hover:text-purple-700 transition-all tracking-widest uppercase">Connect</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </aside>

          </div>

        </div>
      </div>
    </ProtectedRoute>
  );
}
