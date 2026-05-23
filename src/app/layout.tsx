import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GitHub Profile Finder // Premium Developer Analytics Dashboard",
  description: "Explore advanced developer profiles, repository statistics, dynamic contribution graphs, and real-time recent activity timelines in a modern SaaS interface.",
  keywords: ["github finder", "profile search", "developer analytics", "github stats", "modern dashboard"],
  authors: [{ name: "Antigravity Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
      style={{ colorScheme: "dark" }}
      suppressHydrationWarning
    >
      <body 
        className="min-h-full flex flex-col bg-[#0F172A] text-slate-100 overflow-x-hidden selection:bg-indigo-500/30 selection:text-white"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
