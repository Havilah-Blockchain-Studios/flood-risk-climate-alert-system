// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

export function RiskMapSection() {
  return (
    <section id="risk-map" className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Interactive Flood Risk Map</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore flood-prone zones across Lagos and other Nigerian cities. Data sourced from
            OpenStreetMap, NASA SRTM elevation data, and government GIS datasets.
          </p>
        </div>

        {/* Map embed placeholder */}
        <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-200 bg-gray-900 aspect-video flex items-center justify-center relative">
          <div className="text-center text-white">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary-600/30 border border-primary-500/40 flex items-center justify-center text-3xl">
              🗺️
            </div>
            <p className="text-lg font-semibold mb-2">3D Flood Map</p>
            <p className="text-gray-400 text-sm mb-6 max-w-xs">
              Launch the full interactive 3D simulation powered by CesiumJS
            </p>
            <a
              href="http://localhost:3000"
              className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-xl text-sm font-medium transition-colors"
            >
              Open Full Map
            </a>
          </div>

          {/* Decorative grid overlay */}
          <div className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage: "linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        {/* Legend */}
        <div className="mt-6 flex flex-wrap gap-4 justify-center">
          {[
            { color: "bg-risk-extreme", label: "Extreme Risk" },
            { color: "bg-risk-high", label: "High Risk" },
            { color: "bg-risk-medium", label: "Medium Risk" },
            { color: "bg-risk-low", label: "Low Risk" },
          ].map(({ color, label }) => (
            <div key={label} className="flex items-center gap-2 text-sm text-gray-600">
              <span className={`w-3 h-3 rounded-full ${color}`} />
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
