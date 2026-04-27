// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import dynamic from "next/dynamic";
import { Suspense } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { Sidebar } from "@/components/layout/Sidebar";
import { AlertBanner } from "@/components/alerts/AlertBanner";
import { LoadingScreen } from "@/components/ui/LoadingScreen";

// Cesium must be loaded client-side only (browser APIs)
const FloodViewer = dynamic(() => import("@/components/viewer/FloodViewer"), {
  ssr: false,
  loading: () => <LoadingScreen message="Initializing 3D terrain..." />,
});

export default function DashboardPage() {
  return (
    <div className="relative w-full h-full bg-surface">
      <AlertBanner />

      <div className="absolute inset-0 flex flex-col">
        <TopBar />

        <div className="relative flex-1 flex overflow-hidden">
          <Sidebar />

          <main className="flex-1 relative">
            <Suspense fallback={<LoadingScreen message="Loading flood simulation..." />}>
              <FloodViewer />
            </Suspense>
          </main>
        </div>
      </div>
    </div>
  );
}
