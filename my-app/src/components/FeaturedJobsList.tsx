"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../api/client";

export default function FeaturedJobsList() {
  const { data: jobs, isLoading, error } = useQuery({
    queryKey: ["jobs"],
    queryFn: async () => {
      const { data } = await apiClient.get("/Post");
      return data.data || [];
    },
  });

  if (isLoading) {
    return <p className="text-center text-gray-400 py-10">Loading...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500 py-10">Error loading jobs: {error instanceof Error ? error.message : "Unknown error"}</p>;
  }

  if (!jobs || jobs.length === 0) {
    return <p className="text-center text-gray-400 py-10">No jobs found</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {jobs.map((job: Record<string, string>, index: number) => (
        <div
          key={job.id || index}
          className="border border-gray-200 rounded-xl p-5 hover:shadow-lg transition-shadow"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
              💼
            </div>
            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700">
              {job.jobType || "FULL-TIME"}
            </span>
          </div>

          <h3 className="text-base font-semibold text-gray-900 truncate">
            {job.content || "Post Content"}
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            User ID: {job.userId || "Unknown"} &bull; {job.createdAt ? new Date(job.createdAt).toLocaleDateString() : "Just now"}
          </p>
          <div className="flex gap-2 mt-3">
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600">
              Post ID: {job.id}
            </span>
          </div>

          <div className="flex justify-between items-center mt-5 pt-4 border-t border-gray-100">
            <p className="text-sm font-semibold text-gray-900">
              {job.salary || "Competitive"}
            </p>
            <a href="#" className="text-xs font-semibold text-purple-700">
              Apply now
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
