"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../api/client";

interface Post {
  id?: number;
  userId?: number;
  content?: string;
  createdAt?: string;
}

export default function DashboardJobs() {
  const { data: posts, isLoading, error } = useQuery<Post[]>({
    queryKey: ["dashboard-posts"],
    queryFn: async () => {
      const { data } = await apiClient.get("/Post");
      return data.data || [];
    },
  });

  if (isLoading) {
    return <div className="text-sm text-gray-500 py-10">Loading recommended jobs...</div>;
  }

  if (error || !posts) {
    return <div className="text-sm text-red-500 py-10">Failed to load posts: {error instanceof Error ? error.message : "Network error"}</div>;
  }

  const displayPosts = posts.slice(0, 3);

  if (displayPosts.length === 0) {
    return <div className="text-sm text-gray-500 py-10">No posts recommended for you at the moment.</div>;
  }

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {displayPosts.map((post, index) => (
        <div key={post.id || index} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center text-white font-bold">
              P
            </div>
            <button className="text-gray-400 hover:text-gray-600 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </button>
          </div>

          <h3 className="text-lg font-bold text-gray-900 truncate">{post.content || "Post Content"}</h3>
          <p className="text-sm text-gray-500 mt-1">User ID: {post.userId || "Unknown"} &bull; {post.createdAt ? new Date(post.createdAt).toLocaleDateString() : "Just now"}</p>

          <div className="flex flex-wrap gap-2 mt-4">
            <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
              Post ID: {post.id}
            </span>
            {index === 0 && (
              <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-medium rounded-full">
                Recent
              </span>
            )}
          </div>

          <button className="w-full mt-6 py-2.5 bg-[#f4f2ee] text-purple-700 hover:bg-[#e8e5df] text-sm font-semibold rounded-lg transition-colors">
            View Post
          </button>
        </div>
      ))}
    </div>
  );
}
