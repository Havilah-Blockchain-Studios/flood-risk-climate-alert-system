// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Emergency Response Console | Flood Risk System",
  description: "Real-time emergency operations dashboard for flood incident management",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-surface text-slate-200 antialiased">{children}</body>
    </html>
  );
}
