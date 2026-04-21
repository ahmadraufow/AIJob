"use client";

import React from "react";
import { useAuthStore } from "@/store/useAuthStore";
import FeedPage from "./feed/page";
import LandingHero from "@/components/LandingHero"; // I will extract current home content here

export default function RootPage() {
  const { isAuthenticated, isLoading } = useAuthStore();

  if (isLoading) {
      return (
          <div className="flex h-screen w-screen items-center justify-center bg-gray-50 text-purple-700 font-bold">
              AIJob.tj
          </div>
      );
  }

  // If logged in, show Feed (LinkedIn style)
  if (isAuthenticated) {
     return <FeedPage />;
  }

  // If not logged in, show Landing/Marketing Page
  return <LandingHero />;
}
