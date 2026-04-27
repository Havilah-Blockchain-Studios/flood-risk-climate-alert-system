// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

export function NavBar() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center text-white font-bold text-sm">
            F
          </div>
          <span className="font-semibold text-gray-900">Flood Safety Nigeria</span>
        </div>

        <div className="hidden md:flex items-center gap-6 text-sm text-gray-600">
          <a href="#risk-map" className="hover:text-primary-600 transition-colors">Risk Map</a>
          <a href="#neighborhoods" className="hover:text-primary-600 transition-colors">Neighborhoods</a>
          <a href="#safety-guide" className="hover:text-primary-600 transition-colors">Safety Guide</a>
          <a href="#resources" className="hover:text-primary-600 transition-colors">Resources</a>
        </div>

        <a
          href="/emergency"
          className="bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          Emergency Info
        </a>
      </div>
    </nav>
  );
}
