import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const timeline = [
  {
    date: 'Feb 2024 – Present',
    role: 'Brand Strategist',
    company: 'Open Door Realtec',
    desc: 'Leading complete Sales & Marketing Department. Managing 50+ residential and commercial real estate projects across Kolkata & Howrah. Driving brand identity, digital campaigns, and sales funnels.',
    color: 'cyan',
  },
  {
    date: 'Nov 2023 – Feb 2024',
    role: 'Sales Intern',
    company: 'Aditya Realty',
    desc: 'Hands-on experience in real estate sales, client acquisition, and lead nurturing. Developed core sales techniques that laid the foundation for 100+ eventual sales.',
    color: 'amber',
  },
]

const achievements = [
  { icon: '🏗️', title: '50+ Projects Managed', desc: 'Residential & Commercial across Kolkata and Howrah' },
  { icon: '💰', title: '100+ Sales Closed', desc: 'Consistent performer over 3 years in real estate' },
  { icon: '🎯', title: 'Full Dept. Leadership', desc: 'Managed complete Sales & Marketing department' },
  { icon: '🏆', title: 'Rank 2 — Science Olympiad', desc: 'West Bengal Science Talent Search Examination' },
]

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="orb w-96 h-96 bg-purple-600 -top-20 -right-32 opacity-10" />

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="font-mono text-xs tracking-[0.3em] text-cyan-400/60 mb-3 uppercase">◆ About Me</div>
          <h2 className="section-title text-4xl md:text-6xl text-slate-100">
            The Story So <span className="neon-cyan">Far</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-20">
          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="text-slate-400 text-sm font-mono tracking-widest uppercase mb-8">Experience Timeline</h3>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-amber-500/30 to-transparent" />
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.15 }}
                  className="relative pl-12 pb-12 last:pb-0"
                >
                  <div className={`absolute left-0 top-1 w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold ${
                    item.color === 'cyan' 
                      ? 'border-cyan-400 text-cyan-400 bg-cyan-400/10' 
                      : 'border-amber-400 text-amber-400 bg-amber-400/10'
                  }`}>
                    {i + 1}
                  </div>
                  <div className="font-mono text-xs text-slate-500 mb-1">{item.date}</div>
                  <div className={`text-xl font-bold mb-1 ${item.color === 'cyan' ? 'text-cyan-400' : 'text-amber-400'}`}>
                    {item.role}
                  </div>
                  <div className="text-slate-300 font-semibold text-sm mb-3">{item.company}</div>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <h3 className="text-slate-400 text-sm font-mono tracking-widest uppercase mb-8">Key Achievements</h3>
            <div className="grid grid-cols-1 gap-4">
              {achievements.map((a, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  whileHover={{ x: 8, borderColor: 'rgba(0,245,255,0.4)' }}
                  className="glass p-5 rounded-xl border border-slate-700/50 flex items-start gap-4 cursor-default transition-all duration-300"
                >
                  <span className="text-2xl">{a.icon}</span>
                  <div>
                    <div className="text-slate-100 font-bold mb-1">{a.title}</div>
                    <div className="text-slate-500 text-sm">{a.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quote */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
              className="mt-8 p-6 border-l-2 border-cyan-500/50 bg-cyan-500/5 rounded-r-xl"
            >
              <p className="text-slate-300 italic text-sm leading-relaxed">
                "To pursue a challenging and creative career where I can apply my knowledge, creativity, and contribute effectively while continuously learning new skills."
              </p>
              <div className="font-mono text-xs text-cyan-400/60 mt-3">— Career Objective</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
