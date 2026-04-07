import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'

const stats = [
  { value: 50, suffix: '+', label: 'Projects Managed', sub: 'Residential & Commercial', icon: '🏗️', color: '#00f5ff' },
  { value: 100, suffix: '+', label: 'Sales Closed', sub: 'Over 3 years in real estate', icon: '💰', color: '#ffb830' },
  { value: 3, suffix: '+', label: 'Years Experience', sub: 'In Sales & Brand Strategy', icon: '📅', color: '#7c3aed' },
  { value: 2, suffix: 'nd', label: 'State Rank', sub: 'WB Science Talent Search', icon: '🏆', color: '#22c55e' },
]

const funnelSteps = [
  { label: 'Market Research', w: '100%', color: '#7c3aed', value: '500+ leads/mo' },
  { label: 'Lead Generation', w: '82%', color: '#6d28d9', value: '410 qualified' },
  { label: 'Client Pitching', w: '64%', color: '#00b8c8', value: '320 pitched' },
  { label: 'Negotiation', w: '46%', color: '#00a0b0', value: '230 negotiated' },
  { label: 'Conversion', w: '28%', color: '#ffb830', value: '100+ closed ✓' },
]

function StatCard({ stat, inView, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="glass p-8 rounded-2xl border border-slate-700/50 relative overflow-hidden group cursor-default"
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at 50% 50%, ${stat.color}08 0%, transparent 70%)` }}
      />
      <div className="text-4xl mb-4">{stat.icon}</div>
      <div className="font-mono text-5xl font-bold mb-2" style={{ color: stat.color }}>
        {inView && (
          <CountUp end={stat.value} duration={2} delay={index * 0.15} />
        )}
        {stat.suffix}
      </div>
      <div className="text-slate-100 font-bold text-lg mb-1">{stat.label}</div>
      <div className="text-slate-500 text-sm">{stat.sub}</div>
      <div className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ background: `linear-gradient(90deg, transparent, ${stat.color}, transparent)` }}
      />
    </motion.div>
  )
}

function SalesFunnel({ inView }) {
  return (
    <div className="space-y-3">
      {funnelSteps.map((step, i) => (
        <motion.div
          key={step.label}
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.5 + i * 0.12 }}
          className="flex items-center gap-4"
        >
          <div className="text-slate-500 font-mono text-xs w-4 text-right">{i + 1}</div>
          <div className="flex-1">
            <div className="flex justify-between mb-1.5">
              <span className="text-sm text-slate-300">{step.label}</span>
              <span className="text-xs font-mono" style={{ color: step.color }}>{step.value}</span>
            </div>
            <div className="h-6 bg-slate-800/50 rounded overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={inView ? { width: step.w } : { width: 0 }}
                transition={{ duration: 1, delay: 0.6 + i * 0.12, ease: 'easeOut' }}
                className="h-full flex items-center px-3 text-xs font-mono text-void font-bold"
                style={{ background: step.color }}
              >
              </motion.div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default function Stats() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="stats" className="py-32 relative overflow-hidden grid-bg">
      <div className="orb w-80 h-80 bg-amber-500 top-20 right-20 opacity-8" />

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="font-mono text-xs tracking-[0.3em] text-cyan-400/60 mb-3 uppercase">◆ Impact</div>
          <h2 className="section-title text-4xl md:text-6xl text-slate-100">
            Numbers That <span className="neon-cyan">Speak</span>
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} inView={inView} index={i} />
          ))}
        </div>

        {/* Sales Funnel + Map */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Sales Funnel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="glass p-8 rounded-2xl border border-slate-700/50"
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="text-2xl">⚡</span>
              <div>
                <h3 className="text-slate-100 font-bold text-lg">Sales Conversion Funnel</h3>
                <p className="text-slate-500 text-xs font-mono">Monthly pipeline performance</p>
              </div>
            </div>
            <SalesFunnel inView={inView} />
          </motion.div>

          {/* Location Impact */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="glass p-8 rounded-2xl border border-slate-700/50"
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="text-2xl">🗺️</span>
              <div>
                <h3 className="text-slate-100 font-bold text-lg">Project Impact Map</h3>
                <p className="text-slate-500 text-xs font-mono">West Bengal operations</p>
              </div>
            </div>

            {/* Stylized map */}
            <div className="relative h-56 bg-slate-900 rounded-xl overflow-hidden border border-slate-700/50">
              <svg viewBox="0 0 400 220" className="w-full h-full opacity-60">
                <defs>
                  <radialGradient id="glow1" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#00f5ff" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#00f5ff" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="glow2" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ffb830" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#ffb830" stopOpacity="0" />
                  </radialGradient>
                </defs>
                {/* Background grid */}
                {Array.from({ length: 10 }, (_, i) => (
                  <line key={`h${i}`} x1="0" y1={i * 22} x2="400" y2={i * 22} stroke="#1e293b" strokeWidth="1" />
                ))}
                {Array.from({ length: 18 }, (_, i) => (
                  <line key={`v${i}`} x1={i * 22} y1="0" x2={i * 22} y2="220" stroke="#1e293b" strokeWidth="1" />
                ))}
                {/* Connection line */}
                <line x1="190" y1="110" x2="230" y2="90" stroke="rgba(0,245,255,0.3)" strokeWidth="1.5" strokeDasharray="4,4" />
                {/* Kolkata glow */}
                <circle cx="190" cy="110" r="40" fill="url(#glow1)" />
                <circle cx="190" cy="110" r="12" fill="none" stroke="#00f5ff" strokeWidth="1.5" strokeDasharray="4,2">
                  <animateTransform attributeName="transform" type="rotate" from="0 190 110" to="360 190 110" dur="8s" repeatCount="indefinite" />
                </circle>
                <circle cx="190" cy="110" r="6" fill="#00f5ff" />
                <text x="190" y="155" textAnchor="middle" fill="#00f5ff" fontSize="11" fontFamily="Syne">Kolkata</text>
                <text x="190" y="168" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="Syne">35+ projects</text>
                {/* Howrah glow */}
                <circle cx="230" cy="90" r="30" fill="url(#glow2)" />
                <circle cx="230" cy="90" r="8" fill="#ffb830" />
                <text x="260" y="85" textAnchor="start" fill="#ffb830" fontSize="11" fontFamily="Syne">Howrah</text>
                <text x="260" y="98" textAnchor="start" fill="#64748b" fontSize="9" fontFamily="Syne">15+ projects</text>
              </svg>
            </div>

            <div className="flex gap-6 mt-6">
              {[
                { city: 'Kolkata', count: '35+', color: '#00f5ff', type: 'Residential' },
                { city: 'Howrah', count: '15+', color: '#ffb830', type: 'Commercial' },
              ].map(c => (
                <div key={c.city} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: c.color, boxShadow: `0 0 8px ${c.color}` }} />
                  <div>
                    <div className="text-sm font-bold" style={{ color: c.color }}>{c.city} — {c.count}</div>
                    <div className="text-xs text-slate-500">{c.type}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
