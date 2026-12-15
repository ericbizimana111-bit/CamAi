import type { Metadata } from "next";
import { Lexend } from "next/font/google";
import "./globals.css";

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CamAI — Intelligent AI-Powered Surveillance & Security",
  description:
    "CamAI transforms traditional CCTV surveillance into intelligent, AI-powered security. Detect incidents in real time, recognize people and objects, track events, and interact through a simple mobile application.",
  keywords: [
    "CamAI",
    "AI surveillance",
    "intelligent security",
    "CCTV AI",
    "video analytics",
    "Rwanda security technology",
    "Kigali AI",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lexend.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[#526579] font-sans selection:bg-[#70C9F5]/30 selection:text-[#102A43]">
        {children}
      </body>
    </html>
  );
}
