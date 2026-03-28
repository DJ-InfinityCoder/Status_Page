import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WatchTower - Self-Hosted Uptime & Infrastructure Monitoring",
  description: "Monitor HTTP/HTTPS endpoints, TCP ports, DNS, and Ping. Track SSL certificates and server health. Real-time alerts via Email, Telegram, Discord, Slack. Open source and free.",
  keywords: ["monitoring", "uptime", "infrastructure", "devops", "self-hosted", "open source"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} min-h-full flex flex-col antialiased`}>
        {children}
      </body>
    </html>
  );
}
