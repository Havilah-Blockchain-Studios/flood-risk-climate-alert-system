// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flood Safety Portal | Nigeria",
  description:
    "Community education and interactive flood risk maps for Nigerian cities. Know your risk, stay safe.",
  keywords: ["flood safety", "Lagos flooding", "Nigeria disaster", "climate", "community"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 antialiased">{children}</body>
    </html>
  );
}
