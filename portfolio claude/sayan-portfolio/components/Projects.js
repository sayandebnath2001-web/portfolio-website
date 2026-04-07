import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const projects = [
  {
    id: 1,
    title: 'Greenwood Heights',
    type: 'Residential',
    location: 'Kolkata',
    area: 'Salt Lake',
    status: 'Sold Out',
    units: 48,
    desc: 'Premium 3BHK residential complex with modern amenities. Led full digital marketing campaign and on-ground sales drive, achieving 100% occupancy within 6 months.',
    tags: ['Digital Campaign', 'Lead Gen', 'Sales Drive'],
    instagram: '#',
    website: '#',
  },
  {
    id: 2,
    title: 'Nexus Business Park',
    type: 'Commercial',
    location: 'Howrah',
    area: 'Howrah Station Area',
    status: 'Active',
    units: 120,
    desc: 'State-of-the-art commercial hub for SMEs. Crafted brand identity from scratch, managed social media presence, and drove B2B client acquisition.',
    tags: ['Brand Identity', 'B2B Sales', 'Social Media'],
    instagram: '#',
    website: '#',
  },
  {
    id: 3,
    title: 'Riverside Residency',
    type: 'Residential',
    location: 'Kolkata',
    area: 'Behala',
    status: 'Active',
    units: 36,
    desc: 'Affordable luxury apartments on the banks of the Ganges. Developed and executed targeted Facebook & Instagram campaigns achieving 200% ROI on ad spend.',
    tags: ['Social Ads', 'Content Strategy', 'ROI Optimization'],
    instagram: '#',
    website: '#',
  },
  {
    id: 4,
    title: 'Tech Square Office Hub',
    type: 'Commercial',
    location: 'Kolkata',
    area: 'New Town',
    status: 'Sold Out',
    units: 85,
    desc: 'IT-ready office spaces designed for startups and tech companies. Created comprehensive go-to-market strategy and handled client pitching for all 85 units.',
    tags: ['Go-to-Market', 'Client Pitching', 'Tech Sector'],
    instagram: '#',
    website: '#',
  },
  {
    id: 5,
    title: 'Palm Grove Villas',
    type: 'Residential',
    location: 'Kolkata',
    area: 'Rajarhat',
    status: 'Active',
    units: 24,
    desc: 'Exclusive villa community with private gardens. Managed full-cycle marketing from brand conception to final handover, including influencer partnerships.',
    tags: ['Influencer Marketing', 'Premium Segment', 'Brand Conception'],
    instagram: '#',
    website: '#',
  },
  {
    id: 6,
    title: 'Central Plaza Mall',
    type: 'Commercial',
    location: 'Howrah',
    area: 'Shibpur',
    status: 'Active',
    units: 200,
    desc: 'Mixed-use retail & office complex in the heart of Howrah. Led tenant acquisition strategy and brand awareness campaigns across digital and OOH channels.',
    tags: ['Retail Strategy', 'OOH', 'Tenant Acquisition'],
    instagram: '#',
    website: '#',
  },
]

const statusColors = {
  'Sold Out': { bg: 'bg-emerald-500/15', text: 'text-emerald-400', border: 'border-emerald-500/20' },
  'Active': { bg: 'bg-amber-500/15', text: 'text-amber-400', border: 'border-amber-500/20' },
}

function ProjectCard({ project, onClick }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -8 }}
      onClick={() => onClick(project)}
      className="glass rounded-2xl border border-slate-700/50 overflow-hidden cursor-pointer group card-3d"
    >
      {/* Card Header */}
      <div className={`p-6 border-b border-slate-700/30 relative overflow-hidden ${
        project.type === 'Residential' ? 'bg-cyan-500/5' : 'bg-amber-500/5'
      }`}>
        <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10"
          style={{ background: project.type === 'Residential' ? '#00f5ff' : '#ffb830', filter: 'blur(40px)' }}
        />
        <div className="flex justify-between items-start mb-4">
          <span className={`text-2xl`}>{project.type === 'Residential' ? '🏘️' : '🏢'}</span>
          <div className={`px-2.5 py-1 rounded-full text-xs font-mono border ${statusColors[project.status].bg} ${statusColors[project.status].text} ${statusColors[project.status].border}`}>
            {project.status}
          </div>
        </div>
        <h3 className="text-slate-100 font-bold text-xl mb-1 group-hover:text-cyan-400 transition-colors">{project.title}</h3>
        <div className="flex gap-3 text-xs font-mono text-slate-500">
          <span>{project.type}</span>
          <span>•</span>
          <span>📍 {project.location}, {project.area}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6">
        <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-2">{project.desc}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map(tag => (
            <span key={tag} className="px-2.5 py-1 bg-slate-800 text-slate-400 text-xs rounded-full border border-slate-700">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex justify-between items-center">
          <div className="text-xs text-slate-500">
            <span className="font-mono text-slate-300 font-bold">{project.units}</span> units
          </div>
          <span className={`text-xs font-mono ${project.type === 'Residential' ? 'text-cyan-400' : 'text-amber-400'}`}>
            View Details →
          </span>
        </div>
      </div>
    </motion.div>
  )
}

function ProjectModal({ project, onClose }) {
  if (!project) return null
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{ background: 'rgba(2,4,8,0.85)', backdropFilter: 'blur(12px)' }}
    >
      <motion.div
        initial={{ scale: 0.8, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 40 }}
        onClick={(e) => e.stopPropagation()}
        className="glass max-w-lg w-full rounded-2xl border border-cyan-500/20 overflow-hidden"
      >
        <div className={`p-8 ${project.type === 'Residential' ? 'bg-cyan-500/8' : 'bg-amber-500/8'} border-b border-slate-700/30`}>
          <div className="flex justify-between">
            <span className="text-4xl">{project.type === 'Residential' ? '🏘️' : '🏢'}</span>
            <button onClick={onClose} className="text-slate-500 hover:text-slate-300 text-xl">✕</button>
          </div>
          <h3 className="text-2xl font-bold text-slate-100 mt-4 mb-2">{project.title}</h3>
          <div className="flex gap-3 text-xs font-mono text-slate-500">
            <span className={project.type === 'Residential' ? 'text-cyan-400' : 'text-amber-400'}>{project.type}</span>
            <span>•</span>
            <span>📍 {project.location}, {project.area}</span>
            <span>•</span>
            <span>{project.units} units</span>
          </div>
        </div>
        <div className="p-8">
          <p className="text-slate-300 text-sm leading-relaxed mb-6">{project.desc}</p>
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map(tag => (
              <span key={tag} className="px-3 py-1.5 bg-slate-800 text-slate-300 text-xs rounded-full border border-slate-600">
                {tag}
              </span>
            ))}
          </div>
          <div className="flex gap-4">
            <a href={project.instagram} className="flex-1 py-2.5 text-center border border-slate-600 text-slate-300 hover:border-pink-500 hover:text-pink-400 text-sm rounded-xl transition-all">
              📸 Instagram
            </a>
            <a href={project.website} className="flex-1 py-2.5 text-center border border-slate-600 text-slate-300 hover:border-cyan-500 hover:text-cyan-400 text-sm rounded-xl transition-all">
              🌐 Website
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = filter === 'All' ? projects : projects.filter(p => p.type === filter)

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-16"
        >
          <div className="font-mono text-xs tracking-[0.3em] text-cyan-400/60 mb-3 uppercase">◆ Portfolio</div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="section-title text-4xl md:text-6xl text-slate-100">
              Featured <span className="neon-amber">Projects</span>
            </h2>
            {/* Filter buttons */}
            <div className="flex gap-2">
              {['All', 'Residential', 'Commercial'].map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-5 py-2 text-xs font-mono tracking-wider rounded-lg border transition-all duration-300 ${
                    filter === f
                      ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-400'
                      : 'border-slate-700 text-slate-500 hover:border-slate-500 hover:text-slate-300'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} onClick={setSelected} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}
