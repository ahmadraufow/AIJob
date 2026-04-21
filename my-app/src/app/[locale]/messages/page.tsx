"use client";

import React, { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/api/client";
import { useAuthStore } from "@/store/useAuthStore";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useTranslations } from "next-intl";

interface Conversation {
  id: number;
  user1Id: number;
  user2Id: number;
  lastMessagePreview?: string;
  lastMessageAt?: string;
  unreadCount: number;
}

interface Message {
  id: number;
  conversationId: number;
  senderId: number;
  content: string;
  createdAt: string;
}

interface UserProfile {
  id: number;
  userId: number;
  firstName?: string;
  lastName?: string;
  headline?: string;
  photoUrl?: string;
}

const MOCK_CONVERSATIONS: Conversation[] = [
    { id: 1, user1Id: 1, user2Id: 2, lastMessagePreview: "Hey, check out the new AI Job redesign!", lastMessageAt: new Date().toISOString(), unreadCount: 2 },
    { id: 2, user1Id: 1, user2Id: 3, lastMessagePreview: "Thanks for the connection!", lastMessageAt: new Date(Date.now() - 86400000).toISOString(), unreadCount: 0 }
];

const MOCK_MESSAGES: Record<number, Message[]> = {
    1: [
        { id: 10, conversationId: 1, senderId: 2, content: "Hello! How is the AIJob.tj project going?", createdAt: new Date(Date.now() - 3600000).toISOString() },
        { id: 11, conversationId: 1, senderId: 1, content: "It's going great! I just finished the LinkedIn redesign.", createdAt: new Date(Date.now() - 1800000).toISOString() },
        { id: 12, conversationId: 1, senderId: 2, content: "Hey, check out the new AI Job redesign!", createdAt: new Date().toISOString() },
    ]
};

// Hook to fetch a user's profile by userId
function useUserProfile(userId: number | undefined) {
  return useQuery<UserProfile | null>({
    queryKey: ["user-profile", userId],
    queryFn: async () => {
      if (!userId) return null;
      const { data } = await apiClient.get(`/Profile/by-user/${userId}`);
      return data.data;
    },
    enabled: !!userId,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
  });
}

// Component for conversation list item with real profile data
function ConversationItem({ conv, isSelected, onClick, currentUserId }: { 
  conv: Conversation; 
  isSelected: boolean; 
  onClick: () => void; 
  currentUserId: string | undefined;
}) {
  const otherUserId = String(conv.user1Id) === String(currentUserId) ? conv.user2Id : conv.user1Id;
  const { data: profile } = useUserProfile(otherUserId);

  const name = profile ? `${profile.firstName || ""} ${profile.lastName || ""}`.trim() : `Member ${otherUserId}`;
  const avatar = profile?.photoUrl;

  return (
    <div 
      onClick={onClick}
      className={`px-5 py-5 flex gap-4 border-l-4 cursor-pointer hover:bg-slate-50 transition-all relative group ${
        isSelected ? "bg-white border-purple-700 shadow-sm z-10" : "border-transparent bg-transparent"
      }`}
    >
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-100 to-slate-100 flex items-center justify-center shrink-0 uppercase font-black text-purple-700 text-lg shadow-inner overflow-hidden">
        {avatar ? (
          <img src={avatar} alt={name} className="w-full h-full object-cover" />
        ) : (
          name.charAt(0).toUpperCase()
        )}
      </div>
      <div className="flex-grow overflow-hidden">
        <div className="flex justify-between items-baseline">
          <h4 className="text-[14px] font-black text-slate-900 truncate tracking-tight">{name}</h4>
          <span className="text-[10px] text-slate-400 font-bold">
            {conv.lastMessageAt ? new Date(conv.lastMessageAt).toLocaleDateString([], {month: 'short', day: 'numeric'}) : ""}
          </span>
        </div>
        <p className={`text-[12px] truncate mt-1 leading-snug ${conv.unreadCount > 0 ? "font-black text-slate-900" : "text-slate-500 font-medium"}`}>
          {conv.lastMessagePreview || "No messages yet"}
        </p>
      </div>
      {conv.unreadCount > 0 && (
        <div className="w-5 h-5 bg-purple-700 rounded-full flex items-center justify-center text-[9px] text-white font-black shrink-0 shadow-lg shadow-purple-200">
          {conv.unreadCount}
        </div>
      )}
    </div>
  );
}

// Component for chat header with real profile
function ChatHeader({ conversation, currentUserId }: { conversation: Conversation | undefined; currentUserId: string | undefined }) {
  const otherUserId = conversation
    ? (String(conversation.user1Id) === String(currentUserId) ? conversation.user2Id : conversation.user1Id)
    : undefined;
  const { data: profile } = useUserProfile(otherUserId);

  const name = profile ? `${profile.firstName || ""} ${profile.lastName || ""}`.trim() : `Member ${otherUserId || ""}`;
  const headline = profile?.headline || "Professional";
  const avatar = profile?.photoUrl;

  return (
    <div className="px-4 py-3 border-b border-gray-100 flex justify-between items-center bg-white z-10">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-700 to-indigo-800 flex items-center justify-center shrink-0 text-white font-black text-sm shadow-lg overflow-hidden">
          {avatar ? (
            <img src={avatar} alt={name} className="w-full h-full object-cover" />
          ) : (
            name.charAt(0).toUpperCase()
          )}
        </div>
        <div>
          <h3 className="text-sm font-bold text-gray-900">{name}</h3>
          <p className="text-[10px] text-emerald-600 font-bold">{headline}</p>
        </div>
      </div>
      <div className="flex gap-4">
        <button className="text-gray-500 hover:text-gray-900"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z" /></svg></button>
      </div>
    </div>
  );
}

// Component for a single message bubble with real sender profile
function MessageBubble({ msg, isMe, currentUserEmail }: { msg: Message; isMe: boolean; currentUserEmail?: string }) {
  const { data: profile } = useUserProfile(isMe ? undefined : msg.senderId);

  const senderName = isMe 
    ? (currentUserEmail?.charAt(0).toUpperCase() || "M")
    : (profile ? `${profile.firstName || ""} ${profile.lastName || ""}`.trim().charAt(0).toUpperCase() : "?");
  const senderAvatar = isMe ? undefined : profile?.photoUrl;

  return (
    <div className={`flex gap-4 ${isMe ? "flex-row-reverse" : "animate-in fade-in slide-in-from-left-2"}`}>
      <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-purple-700 to-indigo-800 flex items-center justify-center shrink-0 text-xs font-black text-white uppercase shadow-lg overflow-hidden">
        {senderAvatar ? (
          <img src={senderAvatar} alt="avatar" className="w-full h-full object-cover" />
        ) : (
          senderName
        )}
      </div>
      <div className={`max-w-[70%] space-y-1 ${isMe ? "items-end" : ""}`}>
        <div className={`p-4 rounded-3xl text-sm shadow-xl ${
          isMe ? "bg-purple-700 text-white rounded-tr-none" : "bg-white border border-slate-100 text-slate-800 rounded-tl-none"
        }`}>
          {msg.content}
        </div>
        <p className="text-[10px] text-slate-400 px-2 font-bold uppercase tracking-widest opacity-60">
          {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </div>
  );
}

export default function MessagingPage() {
  const t = useTranslations("Messaging");
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  // Fetch Conversations
  const { data: apiConversations, isLoading: convLoading } = useQuery({
    queryKey: ["conversations"],
    queryFn: async () => {
      const { data } = await apiClient.get("/Conversation");
      return data.data || [];
    },
    refetchInterval: 10000,
  });

  const conversations: Conversation[] = apiConversations && apiConversations.length > 0 ? apiConversations : MOCK_CONVERSATIONS;

  const selectedConversation = conversations.find(c => c.id === selectedId);

  // Fetch Messages for selected conversation
  const { data: apiMessages, isLoading: msgLoading } = useQuery({
    queryKey: ["messages", selectedId],
    queryFn: async () => {
      if (!selectedId) return [];
      const { data } = await apiClient.get(`/Message/by-conversation/${selectedId}`);
      return data.data || [];
    },
    enabled: !!selectedId,
    refetchInterval: 3000, // Faster polling for chat
  });

  const messages: Message[] = (selectedId && apiMessages && apiMessages.length > 0) 
    ? apiMessages 
    : (selectedId ? MOCK_MESSAGES[selectedId] || [] : []);

  // Send Message Mutation
  const sendMutation = useMutation({
    mutationFn: async ({ conversationId, content }: { conversationId: number; content: string }) => {
      return apiClient.post("/Message", { conversationId, content });
    },
    onSuccess: () => {
      setNewMessage("");
      queryClient.invalidateQueries({ queryKey: ["messages", selectedId] });
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    }
  });

  const handleSend = () => {
    if (!selectedId || !newMessage.trim()) return;
    sendMutation.mutate({ conversationId: selectedId, content: newMessage });
  };

  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-mesh pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="premium-card h-[calc(100vh-140px)] flex overflow-hidden border-none shadow-2xl">
            
            {/* Conversations Sidebar */}
            <aside className="w-full sm:w-[320px] lg:w-[400px] border-r border-slate-100 flex flex-col shrink-0 glass rounded-l-2xl">
                <div className="p-5 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="text-lg font-black text-slate-900 tracking-tight">Messaging</h3>
                    <button className="text-slate-500 hover:bg-slate-100 p-2 rounded-full transition-all active:scale-95">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z" /></svg>
                    </button>
                </div>
                
                <div className="px-5 py-3 bg-slate-50/50">
                    <div className="relative flex items-center bg-white border border-slate-200 px-4 py-2 rounded-2xl w-full shadow-sm focus-within:ring-2 focus-within:ring-purple-100 transition-all">
                        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        <input type="text" placeholder="Search messages" className="bg-transparent border-none outline-none text-[13px] ml-3 w-full font-medium" />
                    </div>
                </div>

                <div className="flex-grow overflow-y-auto">
                    {convLoading ? (
                        <div className="p-8 text-[13px] text-slate-400 text-center animate-pulse font-bold uppercase tracking-widest">Hydrating chats...</div>
                    ) : conversations.length === 0 ? (
                        <div className="p-10 text-center space-y-3">
                            <div className="w-16 h-16 bg-slate-100 rounded-full mx-auto flex items-center justify-center">
                                <svg className="w-8 h-8 text-slate-400" fill="currentColor" viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" /></svg>
                            </div>
                            <p className="text-sm font-black text-slate-900">Focus on the future</p>
                            <p className="text-xs text-slate-500">No conversations yet. Start one to build your network.</p>
                        </div>
                    ) : (
                        conversations.map(conv => (
                            <ConversationItem
                                key={conv.id}
                                conv={conv}
                                isSelected={selectedId === conv.id}
                                onClick={() => setSelectedId(conv.id)}
                                currentUserId={user?.id}
                            />
                        ))
                    )}
                </div>
            </aside>

            {/* Message Detail */}
            <main className="flex-grow flex flex-col bg-white">
                {selectedId ? (
                    <>
                        {/* Chat Header */}
                        <ChatHeader conversation={selectedConversation} currentUserId={user?.id} />

                        {/* History */}
                        <div 
                            ref={scrollRef}
                            className="flex-grow overflow-y-auto p-4 space-y-6 bg-gray-50/30"
                        >
                            {msgLoading && <div className="text-center text-xs text-gray-400">Loading messages...</div>}
                            
                            {messages.map((msg) => {
                                const isMe = (String(msg.senderId) === String(user?.id)); 
                                return (
                                    <MessageBubble 
                                        key={msg.id} 
                                        msg={msg} 
                                        isMe={isMe} 
                                        currentUserEmail={user?.email} 
                                    />
                                );
                            })}
                        </div>

                        {/* Input Area */}
                        <div className="p-4 border-t border-gray-100 bg-white shadow-lg">
                            <div className="bg-gray-50 rounded-xl border border-gray-200 p-2 focus-within:border-purple-300 focus-within:ring-2 focus-within:ring-purple-100 transition-all">
                                <textarea 
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    placeholder={t("typeMessage")}
                                    className="w-full bg-transparent border-none outline-none text-sm p-2 resize-none h-20"
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && !e.shiftKey) {
                                            e.preventDefault();
                                            handleSend();
                                        }
                                    }}
                                />
                                <div className="flex justify-between items-center mt-2 px-2">
                                    <div className="flex gap-4">
                                        <button className="text-gray-400 hover:text-gray-600 transition-colors"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19,19H5V5H19M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3Z" /></svg></button>
                                        <button className="text-gray-400 hover:text-gray-600 transition-colors"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" /></svg></button>
                                    </div>
                                    <button 
                                        onClick={handleSend}
                                        disabled={!newMessage.trim() || sendMutation.isPending}
                                        className="px-6 py-1.5 bg-purple-700 text-white font-bold rounded-full text-sm disabled:opacity-50 hover:bg-purple-800 transition-all shadow-md active:translate-y-0.5"
                                    >
                                        {sendMutation.isPending ? t("typing") : t("send")}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex-grow flex flex-col items-center justify-center p-8 text-center space-y-4 bg-gray-50/20">
                         <div className="w-24 h-24 bg-purple-50 rounded-full flex items-center justify-center">
                             <svg className="w-12 h-12 text-purple-700" fill="currentColor" viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" /></svg>
                         </div>
                         <div>
                            <h3 className="text-xl font-bold text-gray-900">Your messages</h3>
                            <p className="text-sm text-gray-500 max-w-sm mx-auto">Select a chat to view the history and continue the professional conversation.</p>
                         </div>
                         <button className="px-6 py-2 border-2 border-purple-700 text-purple-700 font-bold rounded-full hover:bg-purple-50 transition-colors">Start a new chat</button>
                    </div>
                )}
            </main>

          </div>

        </div>
      </div>
    </ProtectedRoute>
  );
}
