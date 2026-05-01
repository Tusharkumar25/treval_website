import React from 'react'

const stats = [
  { value: '2.4M+', label: 'Customers Segmented', sub: 'across 40+ markets' },
  { value: '94%', label: 'Prediction Accuracy', sub: 'validated on live data' },
  { value: '3.2×', label: 'Conversion Lift', sub: 'avg. across clients' },
  { value: '18ms', label: 'Segment Refresh', sub: 'real-time updates' },
]

const testimonials = [
  {
    quote: 'We moved from batch segmentation once a week to real-time. The lift in our re-engagement campaigns was immediate.',
    name: 'Priya Mehta',
    role: 'Head of Growth, FinServe',
    initials: 'PM',
  },
  {
    quote: 'The Underserved segment alone uncovered a customer base we had completely missed. Now it drives 30% of new revenue.',
    name: 'James Calloway',
    role: 'VP Marketing, NexaBank',
    initials: 'JC',
  },
]

export default function Section3() {
  return (
    <div className="w-full min-h-screen bg-gray-900 flex flex-col" style={{ fontFamily: "'DM Sans', sans-serif" }}>



      {/* Main */}
      <div className="flex-1 flex flex-col justify-center px-10 py-16 max-w-7xl mx-auto w-full gap-20">

        {/* Stats row */}
        <div>
          <p className="text-[11px] tracking-[3px] uppercase text-blue-500 font-medium mb-8">Platform Results</p>
          <div className="grid grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <div key={i} className="border border-white/10 rounded-2xl p-6 bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-300 group">
                <p className="text-4xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors duration-300" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {s.value}
                </p>
                <p className="text-sm font-medium text-white/70 mb-1">{s.label}</p>
                <p className="text-xs text-white/30">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials + CTA row */}
        <div className="grid grid-cols-2 gap-8">
          {/* Testimonials */}
          <div className="flex flex-col gap-5">
            <p className="text-[11px] tracking-[3px] uppercase text-blue-500 font-medium mb-2">What Clients Say</p>
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white/[0.04] border border-white/10 rounded-2xl p-7">
                <p className="text-sm text-white/60 leading-relaxed italic mb-6">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-[11px] font-bold text-white">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{t.name}</p>
                    <p className="text-xs text-white/40">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA card */}
          <div className="bg-blue-600 rounded-3xl p-10 flex flex-col justify-between relative overflow-hidden">
            {/* Decorative circle */}
            <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-blue-500/40" />
            <div className="absolute bottom-8 right-8 w-24 h-24 rounded-full bg-blue-700/60" />

            <div className="relative z-10">
              <p className="text-[11px] tracking-[3px] uppercase text-blue-200 font-medium mb-6">Get Started</p>
              <h3 className="text-4xl font-bold text-white leading-tight mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Ready to Know<br />Your Customer?
              </h3>
              <p className="text-sm text-blue-200 leading-relaxed max-w-xs">
                Join 200+ brands using AI-powered segmentation to deliver the right message to the right person — every time.
              </p>
            </div>

            <div className="relative z-10 flex gap-3 mt-10">
              <button className="bg-white text-black text-sm font-semibold rounded-full px-6 py-3 hover:bg-blue-50 transition-colors duration-200">
                Request a Demo
              </button>
              <button className="bg-black/20 border border-white/20 text-white text-sm font-medium rounded-full px-6 py-3 flex items-center gap-2 hover:bg-black/30 transition-colors duration-200">
                View Case Studies <span>→</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer strip */}
        <div className="border-t border-white/10 pt-6 flex items-center justify-between">
          <p className="text-xs text-white/20 tracking-widest uppercase">© 2025 Digital Marketing Platform</p>
          <div className="flex gap-8">
            {['Privacy', 'Terms', 'Contact', 'Careers'].map((link) => (
              <a key={link} href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors duration-200 tracking-wide">
                {link}
              </a>
            ))}
          </div>
          <div className="text-3xl text-white/10 font-light select-none">↗</div>
        </div>
      </div>
    </div>
  )
}
