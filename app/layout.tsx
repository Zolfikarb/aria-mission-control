import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ARIA Mission Control | Agent Monitoring Dashboard",
  description: "Real-time monitoring and orchestration dashboard for ARIA OS agents",
  keywords: ["ARIA", "AI agents", "mission control", "monitoring", "dashboard"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-slate-900 text-white antialiased">
        {children}
      </body>
    </html>
  );
}