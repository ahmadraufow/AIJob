import type { Metadata } from "next";
import { Geist, Geist_Mono, Outfit } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";
import QueryProvider from "@/providers/QueryProvider";
import AIAssistant from "@/components/AIAssistant";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AIJob.tj — Find your dream job in Tajikistan",
  description:
    "Connecting top talent with Tajikistan's best companies through an editorial-first recruitment experience.",
};

import { ThemeProvider } from "@/providers/ThemeProvider";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${outfit.variable} ${geistMono.variable} antialiased`} 
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-mesh font-[family-name:var(--font-outfit)] transition-colors duration-500 selection:bg-purple-100 selection:text-purple-900">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ThemeProvider>
            <QueryProvider>
                <div className="relative z-0">
                    <Navbar />
                    {children}
                    <AIAssistant />
                    <Footer />
                </div>
            </QueryProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
