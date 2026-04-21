"use client";

import React, { useState, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/api/client";
import ProtectedRoute from "@/components/ProtectedRoute";
import FeedSidebar from "@/components/FeedSidebar";
import PeopleSearch from "@/components/PeopleSearch";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "@/i18n/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Share2, MessageSquare, ThumbsUp as Heart, Repeat, MoreHorizontal, Send, Image as ImageIcon, Sparkles, X } from "lucide-react";

interface Post {
  id: number;
  userId: number;
  content: string;
  createdAt: string;
  imageUrl?: string;
}

interface Comment {
  id: number;
  postId: number;
  userId: number;
  content: string;
  createdAt: string;
}

function AuthorHeader({ userId, createdAt }: { userId: number, createdAt: string }) {
    return (
        <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-[1.25rem] bg-slate-900 border border-white/20 flex items-center justify-center text-white font-black text-sm shadow-2xl shadow-slate-900/10 group-hover:bg-purple-600 transition-all duration-500">
                {userId}
            </div>
            <div>
                <p className="text-[15px] font-black text-slate-900 leading-none tracking-tight">Professional #{userId}</p>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mt-2 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-pulse" />
                    Verified Analyst • {new Date(createdAt).toLocaleDateString()}
                </p>
            </div>
        </div>
    );
}

export default function FeedPage() {
    const queryClient = useQueryClient();
    const router = useRouter();
    const { user } = useAuthStore();
    const [newPost, setNewPost] = useState("");
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                alert("File size too large (max 5MB)");
                return;
            }
            setSelectedImage(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const removeImage = () => {
        setSelectedImage(null);
        setImagePreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const { data: posts, isLoading } = useQuery<Post[]>({
        queryKey: ["posts"],
        queryFn: async () => {
            const { data } = await apiClient.get("/Post");
            return data.data || [];
        }
    });

    const postMutation = useMutation({
        mutationFn: async ({ content, image }: { content: string, image?: File | null }) => {
            const formData = new FormData();
            formData.append("content", content);
            if (image) {
                formData.append("file", image);
            }
            return apiClient.post("/Post", formData);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["posts"] });
            setNewPost("");
            removeImage();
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

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-mesh pt-24 pb-20">
                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-8 items-start">
                        
                        {/* Left Sidebar */}
                        <FeedSidebar />

                        {/* Middle Feed */}
                        <div className="flex-grow max-w-2xl space-y-6">
                            
                            {/* Create Post */}
                            <div className="premium-card p-6 shadow-2xl shadow-purple-500/5 group focus-within:ring-4 focus-within:ring-purple-500/10 transition-all border-white/60">
                                <div className="flex gap-5">
                                    <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-white/20 flex items-center justify-center text-white font-black shadow-2xl shadow-slate-900/10 shrink-0">
                                        {user?.email?.charAt(0).toUpperCase() || "A"}
                                    </div>
                                    <textarea 
                                        value={newPost}
                                        onChange={(e) => setNewPost(e.target.value)}
                                        placeholder="Broadcast an intelligence update..."
                                        className="flex-grow bg-transparent border-none outline-none resize-none pt-4 text-[15px] font-medium placeholder:text-slate-400 leading-relaxed"
                                        rows={2}
                                    />
                                </div>

                                {/* Image Preview */}
                                <AnimatePresence>
                                    {imagePreview && (
                                        <motion.div 
                                            initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                                            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                                            exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                                            className="mt-6 relative group"
                                        >
                                            <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-2xl max-h-[400px]">
                                                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                            </div>
                                            <button 
                                                onClick={removeImage}
                                                className="absolute top-4 right-4 p-2 bg-slate-900/80 backdrop-blur-xl text-white rounded-2xl hover:bg-rose-600 transition-all shadow-2xl border border-white/10"
                                            >
                                                <X className="w-5 h-5" />
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                                <div className="mt-6 pt-6 border-t border-slate-50 flex justify-between items-center">
                                    <div className="flex gap-3">
                                        <input 
                                            type="file"
                                            ref={fileInputRef}
                                            onChange={handleImageSelect}
                                            accept="image/*"
                                            className="hidden"
                                        />
                                        <button 
                                            onClick={() => fileInputRef.current?.click()}
                                            className="p-3 text-slate-400 hover:text-purple-600 hover:bg-purple-50 rounded-2xl transition-all border border-transparent hover:border-purple-100"
                                        >
                                            <ImageIcon className="w-6 h-6" />
                                        </button>
                                        <button className="p-3 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-2xl transition-all border border-transparent hover:border-indigo-100">
                                            <Sparkles className="w-6 h-6" />
                                        </button>
                                    </div>
                                    <button 
                                        onClick={() => postMutation.mutate({ content: newPost, image: selectedImage })}
                                        disabled={(!newPost.trim() && !selectedImage) || postMutation.isPending}
                                        className="btn-aura"
                                    >
                                        {postMutation.isPending ? "Syncing..." : "Broadcast"}
                                    </button>
                                </div>
                            </div>

                            {/* Feed Loader */}
                            {isLoading && (
                                <div className="premium-card p-16 flex flex-col items-center justify-center gap-6">
                                    <div className="w-16 h-16 rounded-full border-4 border-slate-100 border-t-purple-600 animate-spin" />
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Calibrating Intelligence...</p>
                                </div>
                            )}

                            {/* Posts List */}
                            <AnimatePresence mode="popLayout">
                                {posts?.map((post, idx) => (
                                        <motion.div 
                                            key={post.id} 
                                            initial={{ opacity: 0, y: 30 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: idx * 0.05, ease: [0.16, 1, 0.3, 1], duration: 1 }}
                                            className="premium-card group relative"
                                        >
                                            {/* Aura Insight Badge */}
                                            <div className="absolute top-0 right-0 p-4 z-10">
                                                <div className="px-4 py-2 glass rounded-full flex items-center gap-2 border-purple-100 shadow-xl opacity-0 group-hover:opacity-100 transition-all -translate-y-4 group-hover:translate-y-0 relative overflow-hidden">
                                                    <div className="absolute inset-0 animate-shimmer opacity-30" />
                                                    <Sparkles className="w-3.5 h-3.5 text-purple-600 animate-pulse" />
                                                    <span className="text-[10px] font-black text-purple-700 uppercase tracking-widest relative z-10">Aura Match: 94%</span>
                                                </div>
                                            </div>

                                            {/* Header */}
                                            <div className="px-7 py-6 flex justify-between items-start">
                                                <AuthorHeader userId={post.userId} createdAt={post.createdAt} />
                                                <div className="flex gap-3">
                                                    {post.userId.toString() !== user?.id?.toString() && (
                                                        <button 
                                                            onClick={() => startConversationMutation.mutate(post.userId)}
                                                            className="px-5 py-2.5 bg-slate-900 text-white font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-purple-600 transition-all shadow-xl active:scale-90 relative overflow-hidden group/btn"
                                                        >
                                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700" />
                                                            Message
                                                        </button>
                                                    )}
                                                <button className="text-slate-300 hover:text-slate-600 hover:bg-slate-50 p-2 rounded-xl transition-all">
                                                    <MoreHorizontal className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="px-6 pb-5 text-[15px] text-slate-800 leading-relaxed font-medium">
                                            {post.content}
                                        </div>

                                        {/* Post Image */}
                                        {post.imageUrl && (
                                            <div className="px-6 pb-6">
                                                 <img 
                                                    src={post.imageUrl} 
                                                    alt="Post content" 
                                                    className="w-full rounded-[2rem] shadow-2xl border border-slate-100 object-cover max-h-[600px] transition-transform duration-700 hover:scale-[1.01]"
                                                 />
                                            </div>
                                        )}

                                        {/* Actions */}
                                        <div className="px-3 py-2 flex items-center gap-2 border-t border-slate-50 mx-4 mb-3">
                                            <button className="flex-1 flex items-center justify-center gap-2.5 py-3 text-slate-500 hover:bg-rose-50 hover:text-rose-600 rounded-2xl transition-all font-black text-[10px] uppercase tracking-[0.15em]">
                                                <Heart className="w-4 h-4" /> Like
                                            </button>
                                            <button className="flex-1 flex items-center justify-center gap-2.5 py-3 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 rounded-2xl transition-all font-black text-[10px] uppercase tracking-[0.15em]">
                                                <MessageSquare className="w-4 h-4" /> Comment
                                            </button>
                                            <button className="flex-1 flex items-center justify-center gap-2.5 py-3 text-slate-500 hover:bg-emerald-50 hover:text-emerald-600 rounded-2xl transition-all font-black text-[10px] uppercase tracking-[0.15em]">
                                                <Repeat className="w-4 h-4" /> Repost
                                            </button>
                                            <button className="flex-1 flex items-center justify-center gap-2.5 py-3 text-slate-500 hover:bg-purple-50 hover:text-purple-600 rounded-2xl transition-all font-black text-[10px] uppercase tracking-[0.15em]">
                                                <Share2 className="w-4 h-4" /> Send
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>

                        {/* Right Sidebar */}
                        <div className="hidden lg:block w-[320px] sticky top-24">
                            <PeopleSearch />
                        </div>

                    </div>
                </main>
            </div>
        </ProtectedRoute>
    );
}
