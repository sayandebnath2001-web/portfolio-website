import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const coreSkills = [
  { name: 'Sales Strategy', level: 92, color: '#00f5ff' },
  { name: 'Brand Strategy', level: 90, color: '#00f5ff' },
  { name: 'Marketing Strategy', level: 88, color: '#00f5ff' },
  { name: 'Business Analytics', level: 82, color: '#7c3aed' },
  { name: 'Team Management', level: 85, color: '#7c3aed' },
]

const techSkills = [
  { name: 'Web Development', level: 78, color: '#ffb830' },
  { name: 'Frontend Design', level: 80, color: '#ffb830' },
  { name: 'Database Management', level: 72, color: '#ffb830' },
]

const softSkills = [
  { name: 'Communication', level: 95, color: '#22c55e' },
  { name: 'Problem Solving', level: 88, color: '#22c55e' },
  { name: 'Content Writing', level: 85, color: '#22c55e' },
  { name: 'Analytical Thinking', level: 87, color: '#22c55e' },
]

const tags = [
  'Sales Funnel Design', 'CRM Management', 'Market Research', 
  'Lead Generation', 'Real Estate Marketing', 'Social Media Strategy',
  'Data Analysis', 'Client Relations', 'Campaign Management', 'ROI Optimization',
  'Brand Positioning', 'Competitive Analysis', 'Digital Marketing', 'B2B Sales',
]

function SkillBar({ skill, inView, delay }) {
  return (
    <div className="mb-5">
      <div className="flex justify-between mb-2">
        <span className="text-sm text-slate-300 font-medium">{skill.name}</span>
        <span className="text-xs font-mono" style={{ color: skill.color }}>{skill.level}%</span>
      </div>
      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay, ease: 'easeOut' }}
          className="h-full rounded-full relative"
          style={{ background: `linear-gradient(90deg, ${skill.color}88, ${skill.color})` }}
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full"
            style={{ background: skill.color, boxShadow: `0 0 8px ${skill.color}` }}
          />
        </motion.div>
      </div>
    </div>
  )
}

function RadarChart({ inView }) {
  const skills = [
    { label: 'Sales', value: 0.92 },
    { label: 'Brand', value: 0.90 },
    { label: 'Marketing', value: 0.88 },
    { label: 'Analytics', value: 0.82 },
    { label: 'Tech', value: 0.78 },
    { label: 'Leadership', value: 0.85 },
  ]

  const cx = 150, cy = 150, r = 110
  const n = skills.length
  const getPoint = (i, value) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2
    return {
      x: cx + r * value * Math.cos(angle),
      y: cy + r * value * Math.sin(angle),
    }
  }
  const getGridPoint = (i, level) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2
    return { x: cx + r * level * Math.cos(angle), y: cy + r * level * Math.sin(angle) }
  }

  const skillPath = skills.map((s, i) => {
    const p = getPoint(i, s.value)
    return `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`
  }).join(' ') + ' Z'

  return (
    <svg viewBox="0 0 300 300" className="w-full max-w-xs mx-auto">
      {/* Grid rings */}
      {[0.25, 0.5, 0.75, 1].map((level) => (
        <polygon
          key={level}
          points={Array.from({ length: n }, (_, i) => {
            const p = getGridPoint(i, level)
            return `${p.x},${p.y}`
          }).join(' ')}
          fill="none"
          stroke="rgba(0,245,255,0.1)"
          strokeWidth="1"
        />
      ))}
      {/* Axes */}
      {skills.map((_, i) => {
        const p = getGridPoint(i, 1)
        return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="rgba(0,245,255,0.15)" strokeWidth="1" />
      })}
      {/* Data fill */}
      <motion.path
        d={skillPath}
        fill="rgba(0,245,255,0.1)"
        stroke="#00f5ff"
        strokeWidth="2"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={inView ? { pathLength: 1, opacity: 1 } : {}}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      />
      {/* Points */}
      {skills.map((s, i) => {
        const p = getPoint(i, s.value)
        const label = getGridPoint(i, 1.2)
        return (
          <g key={i}>
            <motion.circle
              cx={p.x} cy={p.y} r="4"
              fill="#00f5ff"
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ delay: 1.5 + i * 0.1 }}
              style={{ filter: 'drop-shadow(0 0 6px #00f5ff)' }}
            />
            <text x={label.x} y={label.y} textAnchor="middle" dominantBaseline="middle"
              fill="#94a3b8" fontSize="11" fontFamily="Syne, sans-serif">
              {s.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      <div className="orb w-96 h-96 bg-cyan-500 -bottom-32 -left-32 opacity-10" />

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="font-mono text-xs tracking-[0.3em] text-cyan-400/60 mb-3 uppercase">◆ Capabilities</div>
          <h2 className="section-title text-4xl md:text-6xl text-slate-100">
            Skills & <span className="neon-amber">Expertise</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12">
          {/* Core Skills */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="glass p-6 rounded-2xl border border-cyan-500/10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                <span className="text-cyan-400 text-sm">◈</span>
              </div>
              <h3 className="text-slate-200 font-bold tracking-wide">Core Skills</h3>
            </div>
            {coreSkills.map((s, i) => (
              <SkillBar key={s.name} skill={s} inView={inView} delay={0.3 + i * 0.1} />
            ))}
          </motion.div>

          {/* Radar chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="glass p-6 rounded-2xl border border-cyan-500/10 flex flex-col items-center"
          >
            <div className="flex items-center gap-3 mb-6 w-full">
              <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <span className="text-purple-400 text-sm">◈</span>
              </div>
              <h3 className="text-slate-200 font-bold tracking-wide">Skills Radar</h3>
            </div>
            <RadarChart inView={inView} />
          </motion.div>

          {/* Tech + Soft */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="glass p-6 rounded-2xl border border-amber-500/10"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
                  <span className="text-amber-400 text-sm">⟨/⟩</span>
                </div>
                <h3 className="text-slate-200 font-bold tracking-wide">Technical</h3>
              </div>
              {techSkills.map((s, i) => (
                <SkillBar key={s.name} skill={s} inView={inView} delay={0.4 + i * 0.1} />
              ))}
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="glass p-6 rounded-2xl border border-green-500/10"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <span className="text-green-400 text-sm">◎</span>
                </div>
                <h3 className="text-slate-200 font-bold tracking-wide">Soft Skills</h3>
              </div>
              {softSkills.map((s, i) => (
                <SkillBar key={s.name} skill={s} inView={inView} delay={0.5 + i * 0.1} />
              ))}
            </motion.div>
          </div>
        </div>

        {/* Skill tags */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-16"
        >
          <div className="text-slate-500 text-xs font-mono tracking-widest uppercase mb-6">Also Proficient In</div>
          <div className="flex flex-wrap gap-3">
            {tags.map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7 + i * 0.04 }}
                whileHover={{ scale: 1.08, borderColor: 'rgba(0,245,255,0.4)', color: '#00f5ff' }}
                className="px-4 py-2 text-xs font-mono border border-slate-700 text-slate-400 rounded-full cursor-default transition-all duration-300"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
