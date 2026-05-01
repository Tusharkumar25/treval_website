import React, { useState } from 'react'

const steps = [
  {
    num: '01',
    title: 'Data Collection',
    subtitle: 'Behavioral & Transactional',
    desc: 'We gather multi-source signals — app usage, purchase history, support interactions, and engagement metrics — into a unified customer profile.',
    stat: '500M+',
    statLabel: 'data points daily',
  },
  {
    num: '02',
    title: 'AI Modeling',
    subtitle: 'Predict & Classify',
    desc: 'Our transformer-based models score each user on intent, lifetime value, and churn risk — then assign them to a living, adaptive segment.',
    stat: '94%',
    statLabel: 'prediction accuracy',
  },
  {
    num: '03',
    title: 'Activation',
    subtitle: 'Right Place, Right Time',
    desc: 'Segments feed directly into your CRM, ad platform, and email engine — triggering hyper-personalised campaigns without manual rules.',
    stat: '3.2×',
    statLabel: 'avg. conversion lift',
  },
]

const segments = [
  { label: 'Satisfied', sub: 'High intent buyers' },
  { label: 'Underserved', sub: 'Mid-funnel prospects' },
  { label: 'Underbanked', sub: 'Needs re-engagement' },
]

export default function Section2() {
  const [active, setActive] = useState(0)

  return (
    <div className="w-full min-h-screen bg-[#f5f5f3] flex flex-col" style={{ fontFamily: "'DM Sans', sans-serif" }}>

      {/* Nav bar */}
      <div className="flex items-center justify-between px-10 pt-8">
        <span className="text-[11px] tracking-[3px] uppercase font-medium border border-black/15 rounded-full px-4 py-1.5 bg-white">
          How It Works
        </span>
        <span className="text-[11px] tracking-[3px] uppercase text-gray-400">Digital Marketing Platform</span>
      </div>

      {/* Body */}
      <div className="flex flex-1 items-center gap-16 px-10 py-14 max-w-7xl mx-auto w-full">

        {/* Left */}
        <div className="w-2/5 flex-shrink-0">
          <p className="text-[11px] tracking-[3px] uppercase text-blue-600 mb-4 font-medium">Segmentation Engine</p>
          <h2 className="text-5xl font-bold leading-[1.08] mb-6 text-black" style={{ fontFamily: "'Playfair Display', serif" }}>
            Three Steps to<br /><span className="text-blue-600">Precision</span><br />Audiences
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed mb-10 max-w-sm">
            Depending on customer satisfaction and access to services, potential target audiences are divided into living segments — updated in real time.
          </p>

          {/* Step tabs */}
          <div className="flex flex-col gap-3">
            {steps.map((s, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`flex items-center gap-4 text-left px-5 py-4 rounded-2xl border transition-all duration-300 ${
                  active === i ? 'bg-black text-white border-black' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'
                }`}
              >
                <span className={`text-[11px] tracking-widest font-medium ${active === i ? 'text-blue-400' : 'text-gray-300'}`}>{s.num}</span>
                <div>
                  <p className={`text-sm font-medium ${active === i ? 'text-white' : 'text-black'}`}>{s.title}</p>
                  <p className="text-xs mt-0.5 text-gray-400">{s.subtitle}</p>
                </div>
                {active === i && <span className="ml-auto text-blue-400 text-lg">→</span>}
              </button>
            ))}
          </div>
          <div className="mt-12 text-5xl text-gray-200 select-none font-light">↗</div>
        </div>

        {/* Right */}
        <div className="flex-1 flex flex-col gap-5">
          {/* Detail card */}
          <div className="bg-white rounded-3xl p-10 border border-gray-100 relative overflow-hidden">
            <span className="absolute top-2 right-4 text-[110px] font-bold text-gray-50 select-none leading-none" style={{ fontFamily: "'Playfair Display', serif" }}>
              {steps[active].num}
            </span>
            <p className="text-[11px] tracking-[3px] uppercase text-blue-600 font-medium mb-4">Step {steps[active].num}</p>
            <h3 className="text-3xl font-bold text-black mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{steps[active].title}</h3>
            <p className="text-sm text-blue-500 font-medium mb-5">{steps[active].subtitle}</p>
            <p className="text-sm text-gray-500 leading-relaxed max-w-md">{steps[active].desc}</p>
            <div className="mt-8 inline-flex items-end gap-3 bg-blue-600 rounded-2xl px-6 py-4">
              <span className="text-4xl font-bold text-white leading-none">{steps[active].stat}</span>
              <span className="text-xs text-blue-200 pb-1">{steps[active].statLabel}</span>
            </div>
          </div>

          {/* Segment mini cards */}
          <div className="grid grid-cols-3 gap-4">
            {segments.map((seg, i) => (
              <div
                key={i}
                onClick={() => setActive(i)}
                className={`rounded-2xl p-5 border cursor-pointer transition-all duration-300 ${
                  active === i ? 'bg-blue-600 border-blue-600' : 'bg-white border-gray-100 hover:border-blue-300'
                }`}
              >
                <p className={`text-[10px] tracking-widest uppercase font-medium mb-2 ${active === i ? 'text-blue-200' : 'text-gray-400'}`}>Segment {i + 1}</p>
                <p className={`text-sm font-semibold ${active === i ? 'text-white' : 'text-black'}`}>{seg.label}</p>
                <p className={`text-xs mt-1 ${active === i ? 'text-blue-200' : 'text-gray-400'}`}>{seg.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
