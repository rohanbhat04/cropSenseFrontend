// ResultsDisplay.jsx
import React from 'react';
import {
  Leaf,
  Thermometer,
  Droplet,
  Box,
  Award,
  Calendar,
  Sprout,
  Zap,
  Info,
  ChevronLeft,
  DownloadCloud
} from 'lucide-react';

/**
 * ResultsDisplay
 * Props:
 *  - data: object containing analysis results (see defaultData below for structure)
 *  - onBack: function to go back to previous screen
 *
 * Tailwind CSS is used for styling. This component is intentionally presentational:
 * pass real data into `data` prop when integrating into your app.
 */

export default function ResultsDisplay({ data = defaultData, onBack = () => {} }) {
  const {
    soilSummary,
    cropSuitability,
    fertilizerRecommendations,
    irrigation,
    insights,
    meta
  } = data;

  const downloadJSON = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cropsense-recommendation-${meta?.requestId || 'result'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              aria-label="Back"
              className="p-2 rounded-lg hover:bg-green-100 transition"
            >
              <ChevronLeft className="w-6 h-6 text-green-600" />
            </button>

            <div className="flex items-center gap-3">
              <div className="bg-green-600 p-3 rounded-2xl shadow-sm">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-semibold text-gray-800">CropSense</h1>
                <p className="text-sm text-green-600">Recommendation Result • {meta?.region || 'Unknown Region'}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={downloadJSON}
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-green-100 bg-white hover:shadow-md"
            >
              <DownloadCloud className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-gray-700">Download JSON</span>
            </button>
            <span className="text-sm text-gray-500">Generated: {meta?.generatedAt || '—'}</span>
          </div>
        </div>

        {/* Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left column: Soil Summary + Insights */}
          <div className="lg:col-span-1 space-y-6">
            {/* Soil Summary Card */}
            <section className="bg-white rounded-2xl shadow-sm p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold text-gray-800">Soil Summary</h2>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Info className="w-4 h-4 text-green-500" />
                  <span>Lab: {meta?.lab || 'Soil Health Card'}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <SmallStatCard
                  title="pH"
                  value={soilSummary.ph}
                  subtitle={soilSummary.phInterpretation}
                  icon={<Thermometer className="w-5 h-5 text-green-600" />}
                />
                <SmallStatCard
                  title="EC"
                  value={`${soilSummary.ec} dS/m`}
                  subtitle={soilSummary.ecInterpretation}
                  icon={<Droplet className="w-5 h-5 text-green-600" />}
                />
                <SmallStatCard
                  title="Organic Carbon"
                  value={`${soilSummary.oc}%`}
                  subtitle={soilSummary.ocInterpretation}
                  icon={<Leaf className="w-5 h-5 text-green-600" />}
                />
                <SmallStatCard
                  title="Soil Type"
                  value={soilSummary.soilType}
                  subtitle={soilSummary.texture || ''}
                  icon={<Box className="w-5 h-5 text-green-600" />}
                />
              </div>

              <div className="mt-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">NPK (kg/ha)</h4>
                <div className="grid grid-cols-3 gap-2">
                  <NPKChip label="N" value={soilSummary.nitrogen} />
                  <NPKChip label="P" value={soilSummary.phosphorus} />
                  <NPKChip label="K" value={soilSummary.potassium} />
                </div>
              </div>

              <div className="mt-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Micronutrients (ppm)</h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {Object.entries(soilSummary.micronutrients || {}).map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between bg-green-50 rounded-lg px-3 py-2">
                      <span className="text-gray-700">{k.toUpperCase()}</span>
                      <span className="font-medium text-gray-800">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Actionable Insights */}
            <section className="bg-white rounded-2xl shadow-sm p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold text-gray-800">Top Actionable Insights</h2>
                <Award className="w-5 h-5 text-yellow-500" />
              </div>

              <ol className="space-y-3">
                {insights.slice(0, 3).map((ins, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <div className="bg-green-100 text-green-700 rounded-full w-8 h-8 flex items-center justify-center font-semibold">
                      {idx + 1}
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{ins.title}</p>
                      <p className="text-sm text-gray-600">{ins.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* Quick Notes */}
            <section className="bg-white rounded-2xl shadow-sm p-4 text-sm text-gray-600">
              <div className="flex items-center gap-2 mb-2">
                <Sprout className="w-4 h-4 text-green-600" />
                <h3 className="font-medium text-gray-800">Local Context</h3>
              </div>
              <p>
                Recommendations consider local rainfall patterns and common cultivar choices in the
                selected region. For precise fertilizer planning, we recommend validating with your local KVK or extension officer.
              </p>
            </section>
          </div>

          {/* Middle column: Crop Suitability + Fertilizer */}
          <div className="lg:col-span-2 space-y-6">
            {/* Crop Suitability */}
            <section className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">Crop Suitability</h2>
                  <p className="text-sm text-gray-500">Ranked crops for your soil & region</p>
                </div>
                <div className="text-sm text-gray-500">{meta?.agroZone || 'Agro Zone: Not specified'}</div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  {cropSuitability.slice(0, 6).map((c, i) => (
                    <div key={c.crop} className="flex items-center justify-between p-4 rounded-lg border border-green-50 mb-3">
                      <div className="flex items-center gap-4">
                        <div className="bg-green-50 w-12 h-12 rounded-lg flex items-center justify-center">
                          <Sprout className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-800">{c.crop}</div>
                          <div className="text-xs text-gray-500">{c.variety || c.note}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <SuitabilityBadge level={c.suitability} />
                        <div className="text-right text-sm text-gray-600">
                          <div className="font-medium">{c.score}%</div>
                          <div>score</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-3">Why these crops?</h4>
                  <p className="text-sm text-gray-600 mb-3">
                    The ranking uses soil chemistry, texture, rainfall data, and typical cultivar response to generate suitability scores.
                  </p>

                  <div className="bg-green-50 rounded-lg p-3">
                    <div className="text-xs text-gray-700 font-medium mb-2">Recommendation confidence</div>
                    <div className="w-full bg-white rounded-lg p-3">
                      <div className="h-3 rounded-full bg-gradient-to-r from-green-400 to-emerald-600" style={{ width: `${meta?.confidence || 78}%` }} />
                      <div className="text-xs text-gray-600 mt-2">{meta?.confidence || 78}% model confidence</div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Fertilizer Recommendation */}
            <section className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-800">Fertilizer Recommendation</h2>
                <div className="text-sm text-gray-500">Dosage per acre • Application schedule</div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="text-xs text-gray-500">
                      <th className="py-2 pr-4">Fertilizer</th>
                      <th className="py-2 pr-4">Dosage / acre</th>
                      <th className="py-2 pr-4">Timing</th>
                      <th className="py-2 pr-4">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fertilizerRecommendations.map((f) => (
                      <tr key={f.name} className="border-t">
                        <td className="py-3 pr-4">
                          <div className="flex items-center gap-3">
                            <div className="bg-green-50 w-9 h-9 rounded-lg flex items-center justify-center">
                              <Zap className="w-4 h-4 text-green-600" />
                            </div>
                            <div>
                              <div className="font-medium text-gray-800">{f.name}</div>
                              <div className="text-xs text-gray-500">{f.form || ''}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 pr-4 font-semibold text-gray-800">{f.dosage}</td>
                        <td className="py-3 pr-4 text-gray-600">{f.schedule}</td>
                        <td className="py-3 pr-4 text-gray-600">{f.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 text-xs text-gray-500">
                These fertilizer suggestions are tailored to the measured soil nutrient levels and common local crop requirements. Apply following local safety and storage guidelines.
              </div>
            </section>

            {/* Irrigation Recommendation */}
            <section className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xl font-semibold text-gray-800">Water & Irrigation</h2>
                <div className="text-sm text-gray-500">Soil moisture & rainfall aware</div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="text-sm text-gray-700 font-medium mb-1">Soil Moisture</div>
                  <div className="text-lg font-semibold text-gray-800">{irrigation.soilMoisture}%</div>
                  <div className="text-xs text-gray-600 mt-1">measured / modeled</div>
                </div>

                <div className="p-4 bg-white rounded-lg border border-green-50">
                  <div className="text-sm text-gray-700 font-medium mb-1">Irrigation Interval</div>
                  <div className="text-lg font-semibold text-gray-800">{irrigation.intervalDays} days</div>
                  <div className="text-xs text-gray-600 mt-1">Recommended between watering</div>
                </div>

                <div className="p-4 bg-white rounded-lg border border-green-50">
                  <div className="text-sm text-gray-700 font-medium mb-1">Notes</div>
                  <div className="text-sm text-gray-600">{irrigation.notes}</div>
                </div>
              </div>

              <div className="mt-4 text-sm text-gray-600">
                For irrigation scheduling, consider rainfall forecasts and critical crop stages (e.g., flowering). Use micro-irrigation where possible to save water.
              </div>
            </section>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-between text-sm text-gray-500">
          <div>Seed & fertilizer recommendations are indicative — consult local extension for field-specific guidance.</div>
          <div>© CropSense • India</div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------
   Small helper components
   ------------------------- */

function SmallStatCard({ title, value, subtitle, icon }) {
  return (
    <div className="bg-white rounded-lg p-3 shadow-sm flex items-center gap-3">
      <div className="w-11 h-11 bg-green-50 rounded-lg flex items-center justify-center">
        {icon}
      </div>
      <div>
        <div className="text-sm text-gray-600">{title}</div>
        <div className="font-medium text-gray-800">{value}</div>
        {subtitle && <div className="text-xs text-gray-500">{subtitle}</div>}
      </div>
    </div>
  );
}

function NPKChip({ label, value }) {
  return (
    <div className="flex items-center justify-between bg-white border border-green-100 rounded-lg px-3 py-2">
      <div className="text-xs text-gray-600">{label}</div>
      <div className="font-medium text-gray-800">{value ?? '—'}</div>
    </div>
  );
}

function SuitabilityBadge({ level = 'Moderately Suitable' }) {
  const map = {
    'Highly Suitable': 'bg-green-600 text-white',
    'Moderately Suitable': 'bg-amber-100 text-amber-800',
    'Not Suitable': 'bg-red-100 text-red-700'
  };
  const cls = map[level] || 'bg-gray-100 text-gray-700';
  return <span className={`px-3 py-1 rounded-full text-sm font-semibold ${cls}`}>{level}</span>;
}

/* -------------------------
   Default data for preview
   ------------------------- */

const defaultData = {
  meta: {
    requestId: 'CS-20251125-001',
    generatedAt: new Date().toLocaleString(),
    region: 'Karnataka — Western Plains',
    agroZone: 'Zone V (Semi-arid)',
    confidence: 82
  },
  soilSummary: {
    ph: 7.2,
    phInterpretation: 'Neutral — ideal for many crops',
    ec: 0.45,
    ecInterpretation: 'Low salinity',
    oc: 0.55,
    ocInterpretation: 'Low — increase organic matter',
    soilType: 'Loam',
    texture: 'Silt loam',
    nitrogen: 245,
    phosphorus: 18.5,
    potassium: 210,
    micronutrients: {
      zn: 0.8,
      b: 0.5,
      fe: 6.5,
      mn: 3.2,
      cu: 0.4
    }
  },
  cropSuitability: [
    { crop: 'Maize', suitability: 'Highly Suitable', score: 92, variety: 'Hybrid - Local recommended' },
    { crop: 'Paddy', suitability: 'Moderately Suitable', score: 76, variety: 'Short-duration' },
    { crop: 'Groundnut', suitability: 'Moderately Suitable', score: 72, variety: 'Spanish' },
    { crop: 'Sunflower', suitability: 'Highly Suitable', score: 88 },
    { crop: 'Wheat', suitability: 'Not Suitable', score: 45 },
    { crop: 'Vegetables (Mixed)', suitability: 'Moderately Suitable', score: 70 }
  ],
  fertilizerRecommendations: [
    { name: 'Urea', form: '46% N', dosage: '40 kg/acre', schedule: 'Split: 1/3 basal, 2/3 at tillering', notes: 'Apply with irrigation' },
    { name: 'DAP', form: '18-46-0', dosage: '60 kg/acre', schedule: 'Basal (sowing)', notes: 'Adds P and some N' },
    { name: 'MOP (SOP)', form: '60% K2O', dosage: '50 kg/acre', schedule: 'Split with top-dressing', notes: 'Apply based on crop demand' },
    { name: 'NPK 10-26-26', form: 'Blend', dosage: '30 kg/acre', schedule: 'At sowing for vegetable beds', notes: 'Micronutrient blended options available' }
  ],
  irrigation: {
    soilMoisture: 28,
    intervalDays: 7,
    notes: 'Increase frequency during flowering and pod-filling stages. Prefer drip for vegetables.'
  },
  insights: [
    { title: 'Increase Organic Carbon', detail: 'Apply 2–3 t/acre farmyard manure or compost before sowing to improve soil structure and nutrient holding capacity.' },
    { title: 'Use Split Nitrogen Application', detail: 'Avoid all nitrogen at sowing; split doses reduce leaching and improve uptake.' },
    { title: 'Micronutrient Foliar Mix', detail: 'Apply Zn & B foliar spray at early vegetative stage for responsive crops like maize and groundnut.' }
  ]
};
