import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="font-mono text-sm">
            <span className="neon-cyan font-bold text-lg">SD</span>
            <span className="text-slate-500 ml-2">/ Sayan Debnath</span>
          </div>
          <p className="text-slate-600 text-xs mt-1">Brand Strategist & Digital Growth Expert, Kolkata</p>
        </div>
        <div className="text-slate-600 text-xs font-mono text-center">
          Built with Next.js + Tailwind CSS + Framer Motion
        </div>
        <div className="flex gap-6">
          <a href="mailto:sayan.debnath.2001@gmail.com" className="text-slate-500 hover:text-cyan-400 transition-colors text-sm">Email</a>
          <a href="https://linkedin.com" className="text-slate-500 hover:text-cyan-400 transition-colors text-sm">LinkedIn</a>
          <a href="https://github.com" className="text-slate-500 hover:text-cyan-400 transition-colors text-sm">GitHub</a>
        </div>
      </div>
    </footer>
  )
}
