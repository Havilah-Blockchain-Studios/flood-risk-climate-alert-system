// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-primary-900 via-primary-700 to-primary-500 text-white py-24 px-4 overflow-hidden">
      {/* Background watermark */}
      <div className="absolute inset-0 opacity-10 select-none pointer-events-none">
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-blue-400 to-transparent" />
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm mb-6">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Live monitoring active — Lagos, Nigeria
        </div>

        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
          Know Your Flood Risk.
          <br />
          <span className="text-blue-300">Stay Safe.</span>
        </h1>

        <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-10">
          Interactive flood risk maps, safety guides, and real-time alerts for communities across
          Nigeria. Powered by open data and satellite imagery.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#risk-map"
            className="bg-white text-primary-700 font-semibold px-8 py-3 rounded-xl hover:bg-blue-50 transition-colors"
          >
            Check My Area
          </a>
          <a
            href="#safety-guide"
            className="border border-white/40 hover:bg-white/10 font-semibold px-8 py-3 rounded-xl transition-colors"
          >
            Flood Safety Guide
          </a>
        </div>

        {/* Stats strip */}
        <div className="mt-16 grid grid-cols-3 gap-6 text-center border-t border-white/20 pt-8">
          {[
            { value: "6", label: "Monitored cities" },
            { value: "2.4M", label: "People reached" },
            { value: "Real-time", label: "Alert updates" },
          ].map(({ value, label }) => (
            <div key={label}>
              <div className="text-3xl font-bold text-white">{value}</div>
              <div className="text-sm text-blue-200 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
