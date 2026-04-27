// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

const PHASES = [
  {
    phase: "Before Flooding",
    color: "bg-blue-50 border-blue-200",
    headerColor: "text-blue-700",
    steps: [
      "Know your neighborhood's flood risk zone",
      "Prepare an emergency kit: water, food, medications, documents",
      "Identify your nearest emergency shelter",
      "Charge phones and power banks when heavy rain is forecast",
      "Move valuables and important documents to upper floors",
      "Keep a list of emergency contacts including LASEMA (Lagos State Emergency Management Agency)",
    ],
  },
  {
    phase: "During Flooding",
    color: "bg-amber-50 border-amber-200",
    headerColor: "text-amber-700",
    steps: [
      "Do NOT walk or drive through floodwater — 6 inches can knock you down",
      "If trapped, move to the highest point of your building",
      "Signal for help using a torch, bright cloth, or whistle",
      "Avoid contact with floodwater — it may contain sewage or chemicals",
      "Turn off electricity at the main switch if water enters your home",
      "Listen to emergency broadcasts on radio or phone alerts",
    ],
  },
  {
    phase: "After Flooding",
    color: "bg-green-50 border-green-200",
    headerColor: "text-green-700",
    steps: [
      "Do not return home until authorities declare it safe",
      "Document property damage with photos before cleaning",
      "Wear protective clothing when cleaning up flood damage",
      "Boil all water before drinking until supply is confirmed clean",
      "Watch for signs of structural damage before entering buildings",
      "Report remaining hazards (broken lines, collapsed infrastructure) to authorities",
    ],
  },
] as const;

export function SafetyGuideSection() {
  return (
    <section id="safety-guide" className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Flood Safety Guide</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Practical steps for residents to stay safe before, during, and after a flood event.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PHASES.map(({ phase, color, headerColor, steps }) => (
            <div key={phase} className={`rounded-2xl border p-6 ${color}`}>
              <h3 className={`text-lg font-bold mb-4 ${headerColor}`}>{phase}</h3>
              <ol className="space-y-3">
                {steps.map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-gray-700">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-white border flex items-center justify-center text-xs font-bold text-gray-500">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        {/* Emergency numbers */}
        <div className="mt-10 bg-red-50 border border-red-200 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-red-700 mb-4">Nigeria Emergency Contacts</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { name: "LASEMA", number: "767", desc: "Lagos Emergency" },
              { name: "NEMA", number: "0800-CALLNEMA", desc: "National Emergency" },
              { name: "Police", number: "112", desc: "Emergency Services" },
              { name: "FRSC", number: "122", desc: "Road Safety / Rescue" },
            ].map(({ name, number, desc }) => (
              <div key={name} className="bg-white rounded-xl p-3 text-center border border-red-100">
                <div className="text-xs text-gray-500 mb-1">{name}</div>
                <a
                  href={`tel:${number}`}
                  className="text-xl font-bold text-red-600 hover:text-red-700 block"
                >
                  {number}
                </a>
                <div className="text-xs text-gray-500 mt-1">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
