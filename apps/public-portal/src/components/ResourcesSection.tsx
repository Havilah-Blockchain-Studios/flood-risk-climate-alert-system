// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

const RESOURCES = [
  {
    title: "Lagos State Emergency Management Agency",
    description: "Official body coordinating emergency response and disaster management in Lagos State.",
    category: "Government",
    tag: "bg-blue-100 text-blue-700",
  },
  {
    title: "National Emergency Management Agency (NEMA)",
    description: "Federal-level disaster preparedness and response agency for all of Nigeria.",
    category: "Government",
    tag: "bg-blue-100 text-blue-700",
  },
  {
    title: "Open-Meteo Weather API",
    description: "Free, open-source weather API used to power real-time rainfall forecasts in this platform.",
    category: "Open Data",
    tag: "bg-green-100 text-green-700",
  },
  {
    title: "NASA SRTM Elevation Data",
    description: "Shuttle Radar Topography Mission data providing global elevation models used in flood simulation.",
    category: "Satellite Data",
    tag: "bg-purple-100 text-purple-700",
  },
  {
    title: "OpenStreetMap Nigeria",
    description: "Community-contributed map data including roads, drainage, and infrastructure.",
    category: "Open Data",
    tag: "bg-green-100 text-green-700",
  },
  {
    title: "Copernicus Climate Data Store",
    description: "European climate datasets including historical rainfall and flood risk indices for Africa.",
    category: "Climate Data",
    tag: "bg-amber-100 text-amber-700",
  },
] as const;

export function ResourcesSection() {
  return (
    <section id="resources" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Data Sources & Resources</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            This platform is built entirely on open data. All sources are publicly available and
            reusable for research, government planning, and NGO work.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {RESOURCES.map(({ title, description, category, tag }) => (
            <div
              key={title}
              className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow bg-white"
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <h3 className="font-semibold text-gray-900 text-sm leading-tight">{title}</h3>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${tag}`}>
                  {category}
                </span>
              </div>
              <p className="text-sm text-gray-600">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
