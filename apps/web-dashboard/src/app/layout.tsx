// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flood Risk & Climate Alert System | Lagos",
  description:
    "3D geospatial platform for flood risk visualization and emergency preparedness in Nigerian cities",
  keywords: ["flood risk", "Lagos", "Nigeria", "climate", "geospatial", "cesium", "emergency"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
