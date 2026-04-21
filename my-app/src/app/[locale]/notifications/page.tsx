"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/api/client";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useTranslations } from "next-intl";

interface Notification {
  id: number;
  userId: number;
  title: string;
  message: string;
  type: string;
  createdAt: string;
  isRead: boolean;
}

const MOCK_NOTIFICATIONS: Notification[] = [
    { 
        id: 1, 
        userId: 1, 
        title: "New Connection Request", 
        message: "Sarah Jenkins wants to connect with you.", 
        type: "Connection", 
        createdAt: new Date().toISOString(), 
        isRead: false 
    },
    { 
        id: 2, 
        userId: 1, 
        title: "Application Viewed", 
        message: "Lumina Creative viewed your application for Senior Product Designer.", 
        type: "Application", 
        createdAt: new Date(Date.now() - 3600000).toISOString(), 
        isRead: true 
    },
    { 
        id: 3, 
        userId: 1, 
        title: "Job Recommendation", 
        message: "New job matches your profile: Lead AI Engineer at SpaceX.", 
        type: "Job", 
        createdAt: new Date(Date.now() - 86400000).toISOString(), 
        isRead: true 
    }
];

export default function NotificationsPage() {
  const t = useTranslations("Nav");

  const { data: apiNotifications, isLoading } = useQuery({
    queryKey: ["notifications"],
    queryFn: async () => {
      const { data } = await apiClient.get("/Notification");
      return data.data || [];
    },
  });

  const notifications: Notification[] = apiNotifications && apiNotifications.length > 0 ? apiNotifications : MOCK_NOTIFICATIONS;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#f3f2ef] pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6">
            
            {/* Left Sidebar */}
            <aside className="w-full lg:w-[225px] shrink-0 space-y-2">
                <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
                    <h3 className="text-sm font-bold text-gray-900 mb-4">Manage your Notifications</h3>
                    <ul className="space-y-3">
                        <li className="text-xs font-bold text-gray-500 hover:text-purple-700 cursor-pointer">Post reviews</li>
                        <li className="text-xs font-bold text-gray-500 hover:text-purple-700 cursor-pointer">Security and login</li>
                        <li className="text-xs font-bold text-gray-500 hover:text-purple-700 cursor-pointer">Daily digest</li>
                    </ul>
                </div>
            </aside>

            {/* Main Notifications List */}
            <main className="flex-grow max-w-[555px] space-y-2">
                <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                    <div className="px-4 py-3 border-b border-gray-100 flex justify-between items-center">
                        <h2 className="text-base font-bold text-gray-900">Notifications</h2>
                        <button className="text-xs font-bold text-purple-700 hover:underline">Settings</button>
                    </div>

                    <div className="divide-y divide-gray-100">
                        {isLoading ? (
                            <div className="p-8 text-center animate-pulse text-sm text-gray-400">Loading notifications...</div>
                        ) : notifications.length === 0 ? (
                            <div className="p-12 text-center">
                                <p className="text-sm font-bold text-gray-900">No new notifications</p>
                                <p className="text-xs text-gray-500 mt-1">We&apos;ll notify you when something important happens.</p>
                            </div>
                        ) : (
                            notifications.map(noti => (
                                <div key={noti.id} className={`px-4 py-4 flex gap-3 hover:bg-gray-50 transition-colors cursor-pointer ${!noti.isRead ? "bg-purple-50/30" : ""}`}>
                                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center shrink-0">
                                        <svg className="w-6 h-6 text-purple-700" fill="currentColor" viewBox="0 0 24 24"><path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20M11,17H13V15H11V17M11,7V13H13V7H11Z" /></svg>
                                    </div>
                                    <div className="flex-grow">
                                        <p className="text-sm text-gray-900">
                                            <span className="font-bold">{noti.title}</span>: {noti.message}
                                        </p>
                                        <p className="text-[10px] text-gray-500 mt-1">{new Date(noti.createdAt).toLocaleString()}</p>
                                    </div>
                                    <div className="flex flex-col items-end gap-2 shrink-0">
                                        <button className="text-gray-400 hover:text-gray-600 transition-colors">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z" /></svg>
                                        </button>
                                        {!noti.isRead && <div className="w-2 h-2 bg-purple-700 rounded-full"></div>}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </main>

            {/* Right Sidebar */}
            <aside className="hidden lg:block w-[315px] space-y-2">
                 <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm text-center">
                    <p className="text-xs text-gray-500 mb-2">Want more job opportunities?</p>
                    <h4 className="text-sm font-bold text-gray-900 mb-4">Try LinkedIn Premium for free</h4>
                    <button className="px-6 py-2 bg-amber-400 text-amber-900 font-bold rounded-full text-xs hover:bg-amber-500 transition-all">Try for Free</button>
                 </div>
                 <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-wrap gap-2 justify-center">
                    {["About", "Accessibility", "Help Center", "Privacy & Terms", "Ad Choices", "Advertising", "Business Services"].map(link => (
                        <span key={link} className="text-[10px] text-gray-500 hover:text-purple-700 cursor-pointer">{link}</span>
                    ))}
                    <p className="text-[10px] text-gray-700 mt-2 font-bold w-full text-center">AIJob Tajikistan © 2026</p>
                 </div>
            </aside>

          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
