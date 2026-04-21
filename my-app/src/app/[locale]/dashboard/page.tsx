
const SendIcon = () => (
  <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
  </svg>
);
const EyeIcon = () => (
  <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);
const BookmarkIcon = () => (
  <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
  </svg>
);
const NetworkIcon = () => (
  <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
  </svg>
);
const CheckCircleIcon = () => (
  <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const MailIcon = () => (
  <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);
const HistoryIcon = () => (
  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const UserAddIcon = () => (
  <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
  </svg>
);
const SparklesIcon = () => (
  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);

import { getTranslations } from "next-intl/server";
import DashboardJobs from "@/components/DashboardJobs";

import ProtectedRoute from "@/components/ProtectedRoute";

export default async function DashboardPage() {
  const t = await getTranslations("Dashboard");

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-white pb-20 pt-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-12">

        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">{t("greeting")}</h1>
            <p className="text-gray-500 text-sm mt-1">{t("subtitle")}</p>
          </div>
          <div className="relative">
            <input
              type="text"
              placeholder="Jan 15 - Jan 22, 2024"
              readOnly
              className="bg-gray-50 border border-gray-100 text-sm rounded-lg px-4 py-2 text-gray-500 w-full md:w-56"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-6">
              <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center"><SendIcon /></div>
              <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full">+12%</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">24</p>
            <p className="text-sm text-gray-500 mt-1">{t("applicationsSent")}</p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-6">
              <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center"><EyeIcon /></div>
              <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full">+4%</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">1.2k</p>
            <p className="text-sm text-gray-500 mt-1">{t("profileViews")}</p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-6">
              <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center"><BookmarkIcon /></div>
            </div>
            <p className="text-3xl font-bold text-gray-900">48</p>
            <p className="text-sm text-gray-500 mt-1">{t("savedJobs")}</p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-6">
              <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center"><NetworkIcon /></div>
              <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full">+8</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">156</p>
            <p className="text-sm text-gray-500 mt-1">{t("connections")}</p>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">{t("recommended")}</h2>
            <button className="text-sm font-semibold text-purple-700 hover:text-purple-800 transition-colors">{t("viewAll")}</button>
          </div>
          <DashboardJobs />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-gray-900 mb-6">{t("recentActivity")}</h2>
            <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="mt-1 w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center shrink-0"><CheckCircleIcon /></div>
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between">
                      <h4 className="text-sm font-bold text-gray-900">Application Viewed</h4>
                      <span className="text-[10px] uppercase font-bold text-gray-400">2H AGO</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">Hiring managers at <span className="font-medium text-purple-700">Lumina Creative</span> viewed your application for Senior Product Designer.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="mt-1 w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center shrink-0"><MailIcon /></div>
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between">
                      <h4 className="text-sm font-bold text-gray-900">New Message</h4>
                      <span className="text-[10px] uppercase font-bold text-gray-400">5H AGO</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">Sarah from Stripe sent you a message regarding your interest in the UI Engineer role.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="mt-1 w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center shrink-0"><HistoryIcon /></div>
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between">
                      <h4 className="text-sm font-bold text-gray-900">Profile Updated</h4>
                      <span className="text-[10px] uppercase font-bold text-gray-400">YESTERDAY</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">You added <span className="font-semibold text-gray-900">Advanced Figma Prototyping</span> to your skills section.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="mt-1 w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center shrink-0"><UserAddIcon /></div>
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between">
                      <h4 className="text-sm font-bold text-gray-900">New Connection</h4>
                      <span className="text-[10px] uppercase font-bold text-gray-400">YESTERDAY</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">David Miller accepted your connection request.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#4d45a3] rounded-3xl p-8 text-white shadow-lg overflow-hidden relative">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-white opacity-5 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-black opacity-10 rounded-full blur-2xl"></div>
              <div className="flex items-center gap-3 mb-4 relative z-10">
                <SparklesIcon />
                <h3 className="text-lg font-bold">{t("careerAssistant")}</h3>
              </div>
              <p className="text-sm text-white/90 leading-relaxed relative z-10 mb-8">
                Based on your activity, I recommend tailoring your portfolio for &quot;Systems Design&quot; roles. 80% of jobs you saved mention this skill.
              </p>
              <button className="w-full py-3 bg-white text-[#4d45a3] text-sm font-bold rounded-xl hover:bg-gray-50 transition-colors relative z-10">
                Get Suggestions
              </button>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
              <h3 className="text-base font-bold text-gray-900 mb-6">{t("upskill")}</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
                    <span className="text-lg text-gray-600 font-serif italic font-bold">W</span>
                  </div>
                  <div className="w-full">
                    <h4 className="text-xs font-bold text-gray-900 mb-2">Web Accessibility Specialist</h4>
                    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 w-[60%] rounded-full"></div>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
                    <span className="text-lg text-gray-600 font-serif italic font-bold">I</span>
                  </div>
                  <div className="w-full">
                    <h4 className="text-xs font-bold text-gray-900 mb-2">Interaction Design Fundamentals</h4>
                    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 w-[85%] rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
    </ProtectedRoute>
  );
}
