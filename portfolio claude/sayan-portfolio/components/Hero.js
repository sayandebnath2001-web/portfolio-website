import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'

function ParticleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationId
    let particles = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    class Particle {
      constructor() {
        this.reset()
      }
      reset() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 1.5 + 0.3
        this.speedX = (Math.random() - 0.5) * 0.4
        this.speedY = (Math.random() - 0.5) * 0.4
        this.opacity = Math.random() * 0.5 + 0.1
        this.color = Math.random() > 0.7 ? '#ffb830' : '#00f5ff'
      }
      update() {
        this.x += this.speedX
        this.y += this.speedY
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
          this.reset()
        }
      }
      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = this.color
        ctx.globalAlpha = this.opacity
        ctx.fill()
        ctx.globalAlpha = 1
      }
    }

    for (let i = 0; i < 120; i++) particles.push(new Particle())

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => { p.update(); p.draw() })
      // Draw connections
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y)
          if (dist < 100) {
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(0, 245, 255, ${0.08 * (1 - dist / 100)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
      })
      animationId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
      <ParticleCanvas />

      {/* Glow orbs */}
      <div className="orb w-96 h-96 bg-cyan-500 top-10 -left-32" />
      <div className="orb w-80 h-80 bg-amber-500 bottom-20 -right-20" />
      <div className="orb w-64 h-64 bg-purple-600 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 grid md:grid-cols-2 gap-16 items-center">
        {/* Left: Text */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-mono text-xs tracking-[0.3em] text-cyan-400/70 mb-4 uppercase"
          >
            ◆ Brand Strategist & Digital Growth Expert
          </motion.div>

          <h1 className="section-title text-5xl md:text-7xl leading-[0.95] mb-6">
            <span className="block text-slate-100">Sayan</span>
            <span className="block neon-cyan">Debnath</span>
          </h1>

          <div className="text-xl md:text-2xl text-slate-400 mb-8 font-light leading-relaxed">
            <TypeAnimation
              sequence={[
                'Driving Sales. Building Brands.',
                1500,
                'Creating Digital Impact.',
                1500,
                'Turning Strategy into Revenue.',
                1500,
                '50+ Projects. 100+ Sales. One Vision.',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </div>

          <p className="text-slate-500 text-sm md:text-base leading-relaxed mb-10 max-w-lg">
            Brand Strategist at Open Door Realtec, leading complete sales & marketing operations across Kolkata & Howrah. 
            Where analytics meets creativity — building businesses that last.
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3.5 bg-cyan-500 text-void font-bold tracking-wider text-sm hover:bg-cyan-400 transition-all duration-300 rounded"
            >
              VIEW WORK
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3.5 border border-cyan-500/40 text-cyan-400 font-bold tracking-wider text-sm hover:bg-cyan-500/10 transition-all duration-300 rounded"
            >
              LET'S TALK
            </motion.a>
          </div>

          {/* Quick stats */}
          <div className="flex gap-8 mt-12 pt-8 border-t border-slate-800">
            {[
              { n: '50+', label: 'Projects' },
              { n: '100+', label: 'Sales' },
              { n: '3+', label: 'Years' },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-bold neon-cyan font-mono">{s.n}</div>
                <div className="text-xs text-slate-500 tracking-wider uppercase mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: Profile Image Card */}
        <motion.div
          initial={{ opacity: 0, x: 60, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
          className="flex justify-center items-center"
        >
          <div className="relative animate-float">
            {/* Gradient border wrapper */}
            <div className="relative p-1 rounded-full gradient-border">
              <div className="w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden bg-surface">
                <img
                  src="/profile.jpg"
                  alt="Sayan Debnath"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3, delay: 0.5 }}
              className="absolute -top-4 -right-4 glass rounded-xl px-4 py-2 border border-cyan-500/20"
            >
              <div className="text-xs text-slate-400 font-mono">Brand Strategy</div>
              <div className="text-cyan-400 font-bold text-sm">Open Door Realtec</div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, delay: 1 }}
              className="absolute -bottom-4 -left-4 glass rounded-xl px-4 py-2 border border-amber-500/20"
            >
              <div className="text-xs text-slate-400 font-mono">Achievement</div>
              <div className="text-amber-400 font-bold text-sm">🏆 Rank 2 — WB Science</div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4, delay: 0.2 }}
              className="absolute top-1/2 -right-8 glass rounded-xl px-3 py-2 border border-purple-500/20"
            >
              <div className="text-xs text-slate-400 font-mono">Location</div>
              <div className="text-purple-400 font-bold text-sm">📍 Kolkata</div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-slate-500 text-xs font-mono tracking-widest flex flex-col items-center gap-2"
      >
        <span>SCROLL</span>
        <div className="w-px h-8 bg-gradient-to-b from-slate-500 to-transparent" />
      </motion.div>
    </section>
  )
}
