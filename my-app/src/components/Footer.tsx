"use client";

import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Left */}
          <div>
            <p className="text-lg font-bold text-purple-700">{t("brand")}</p>
            <p className="text-xs text-gray-400 mt-1">{t("copy")}</p>
            <p className="text-[10px] text-gray-400 tracking-widest mt-0.5 uppercase">
              {t("editorial")}
            </p>
          </div>

          {/* Right links */}
          <div className="flex flex-wrap gap-6 text-[11px] font-medium text-gray-500 tracking-wider">
            <a href="#" className="hover:text-purple-700 transition-colors">
              {t("termsOfService")}
            </a>
            <a href="#" className="hover:text-purple-700 transition-colors">
              {t("privacyPolicy")}
            </a>
            <a href="#" className="hover:text-purple-700 transition-colors">
              {t("contactUs")}
            </a>
            <a href="#" className="hover:text-purple-700 transition-colors">
              {t("helpCenter")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
