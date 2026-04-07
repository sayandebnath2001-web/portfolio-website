import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    await new Promise(r => setTimeout(r, 1500))
    setSending(false)
    setSent(true)
  }

  const contacts = [
    { icon: '📧', label: 'Email', value: 'sayan.debnath.2001@gmail.com', href: 'mailto:sayan.debnath.2001@gmail.com', color: '#00f5ff' },
    { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/sayan-debnath', href: 'https://linkedin.com', color: '#0077b5' },
    { icon: '🐙', label: 'GitHub', value: 'github.com/sayandebnath', href: 'https://github.com', color: '#6e5494' },
    { icon: '📍', label: 'Location', value: 'Kolkata, West Bengal, India', href: null, color: '#22c55e' },
  ]

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="orb w-96 h-96 bg-cyan-500 -bottom-32 left-1/2 -translate-x-1/2 opacity-10" />

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <div className="font-mono text-xs tracking-[0.3em] text-cyan-400/60 mb-3 uppercase">◆ Let's Connect</div>
          <h2 className="section-title text-4xl md:text-6xl text-slate-100 mb-6">
            Let's Work <span className="neon-cyan">Together</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            Looking for a brand strategist who can drive real sales results? Let's talk about how I can help grow your business.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-slate-300 font-bold mb-8 text-lg">Reach Out Directly</h3>
            <div className="space-y-5 mb-12">
              {contacts.map((c, i) => (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-5"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl glass border border-slate-700/50"
                    style={{ boxShadow: `0 0 20px ${c.color}15` }}>
                    {c.icon}
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-500 mb-0.5">{c.label}</div>
                    {c.href ? (
                      <a href={c.href} className="text-slate-200 hover:text-cyan-400 transition-colors font-medium">
                        {c.value}
                      </a>
                    ) : (
                      <span className="text-slate-200 font-medium">{c.value}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Download CV */}
            <motion.a
              href="/sayan-cv.pdf"
              download
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 text-cyan-400 font-bold tracking-wider rounded-xl hover:from-cyan-500/30 hover:to-purple-500/30 transition-all duration-300"
            >
              <span>↓</span>
              <span>DOWNLOAD RESUME</span>
            </motion.a>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="glass p-8 rounded-2xl border border-slate-700/50"
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-12"
              >
                <div className="text-6xl mb-6">✅</div>
                <h3 className="text-2xl font-bold text-slate-100 mb-3">Message Sent!</h3>
                <p className="text-slate-400">Thanks for reaching out. I'll get back to you within 24 hours.</p>
                <button
                  onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }) }}
                  className="mt-8 text-cyan-400 text-sm font-mono hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-slate-200 font-bold text-lg mb-6">Send a Message</h3>
                {[
                  { name: 'name', label: 'Your Name', type: 'text', placeholder: 'John Doe' },
                  { name: 'email', label: 'Email Address', type: 'email', placeholder: 'john@company.com' },
                  { name: 'subject', label: 'Subject', type: 'text', placeholder: 'What is this about?' },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="block text-xs font-mono text-slate-500 mb-2 uppercase tracking-wider">{field.label}</label>
                    <input
                      type={field.type}
                      value={form[field.name]}
                      onChange={e => setForm(prev => ({ ...prev, [field.name]: e.target.value }))}
                      placeholder={field.placeholder}
                      required
                      className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/30 transition-all text-sm"
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-xs font-mono text-slate-500 mb-2 uppercase tracking-wider">Message</label>
                  <textarea
                    value={form.message}
                    onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Tell me about your project..."
                    required
                    rows={4}
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/30 transition-all text-sm resize-none"
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={sending}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-cyan-500 hover:bg-cyan-400 text-void font-bold tracking-wider rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {sending ? 'SENDING...' : 'SEND MESSAGE →'}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
