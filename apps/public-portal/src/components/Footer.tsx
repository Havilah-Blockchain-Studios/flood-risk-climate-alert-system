// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-primary-600 flex items-center justify-center text-white font-bold text-xs">
                F
              </div>
              <span className="text-white font-semibold">Flood Safety Nigeria</span>
            </div>
            <p className="text-sm">
              Open source geospatial platform for flood risk visualization and emergency preparedness.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="http://localhost:3000" className="hover:text-white transition-colors">3D Flood Viewer</a></li>
              <li><a href="http://localhost:3001" className="hover:text-white transition-colors">Emergency Console</a></li>
              <li><a href="#risk-map" className="hover:text-white transition-colors">Risk Maps</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Open Data</h4>
            <ul className="space-y-2 text-sm">
              <li>OpenStreetMap</li>
              <li>NASA SRTM</li>
              <li>Copernicus Climate</li>
              <li>Open-Meteo</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 text-xs text-center">
          Copyright &copy; 2026 Flood Risk &amp; Climate Alert System Contributors. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
