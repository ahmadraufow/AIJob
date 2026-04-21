"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "@/i18n/navigation";
import { useAuthStore } from "@/store/useAuthStore";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading, checkAuth } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    checkAuth();
  }, [checkAuth, pathname]); // Recheck when pathname changes to ensure token validity

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      // Redirect to login if unauthenticated
      router.push("/login");
    }
  }, [isLoading, isAuthenticated, router]);

  // Optionally show a full-screen loader while checking initial auth status
  if (isLoading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-gray-50">
        <div className="w-8 h-8 border-4 border-purple-200 border-t-purple-700 rounded-full animate-spin"></div>
      </div>
    );
  }

  // If not authenticated, the useEffect will redirect before this mounts, but return null just in case
  if (!isAuthenticated) return null;

  return <>{children}</>;
}
