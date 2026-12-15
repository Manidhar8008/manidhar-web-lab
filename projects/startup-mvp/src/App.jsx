import { useState } from 'react'
import { motion } from 'framer-motion'

const features = [
  { title: 'Ship in days', desc: 'Pre-built flows for waitlist, onboarding, and billing so you launch faster.' },
  { title: 'Conversion first', desc: 'Landing, pricing, and FAQ patterns tuned for early traction.' },
  { title: 'Zero fluff', desc: 'Lean stack: React, Vite, Tailwind. No framework baggage.' },
]

const steps = [
  { n: '01', title: 'Describe the product', body: 'One-sentence value prop and primary audience.' },
  { n: '02', title: 'Drop in this MVP', body: 'Clone, rebrand colors and copy, plug your waitlist form.' },
  { n: '03', title: 'Launch & learn', body: 'Ship to Vercel, measure signups, iterate weekly.' },
]

export default function App() {
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800/80 sticky top-0 bg-zinc-950/80 backdrop-blur z-20">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <span className="font-semibold tracking-tight">Nova</span>
          <nav className="hidden sm:flex gap-6 text-sm text-zinc-400">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#how" className="hover:text-white">How it works</a>
            <a href="#waitlist" className="hover:text-white">Waitlist</a>
          </nav>
          <a href="#waitlist" className="text-sm px-3 py-1.5 rounded-full bg-emerald-500 text-zinc-950 font-medium hover:bg-emerald-400">
            Join waitlist
          </a>
        </div>
      </header>

      <main>
        <section className="max-w-5xl mx-auto px-4 pt-20 pb-16 text-center">
          <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="text-emerald-400 text-sm font-medium mb-4">
            STARTUP MVP TEMPLATE
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">
            Validate faster.<br /><span className="text-zinc-400">Ship the MVP this week.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-zinc-400 text-lg max-w-2xl mx-auto mb-10">
            A minimal, high-converting product shell for early-stage founders. Hero, features, waitlist — nothing extra.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#waitlist" className="px-6 py-3 rounded-lg bg-emerald-500 text-zinc-950 font-semibold hover:bg-emerald-400">Get early access</a>
            <a href="#features" className="px-6 py-3 rounded-lg border border-zinc-700 text-zinc-200 hover:border-zinc-500">See what's included</a>
          </motion.div>
        </section>

        <section id="features" className="max-w-5xl mx-auto px-4 py-16 grid sm:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </section>

        <section id="how" className="max-w-5xl mx-auto px-4 py-16">
          <h2 className="text-2xl font-bold mb-8 text-center">How it works</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <motion.div key={s.n} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="rounded-2xl border border-zinc-800 p-6">
                <span className="text-emerald-400 font-mono text-sm">{s.n}</span>
                <h3 className="font-semibold mt-2 mb-2">{s.title}</h3>
                <p className="text-zinc-400 text-sm">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="waitlist" className="max-w-lg mx-auto px-4 py-20 text-center">
          <h2 className="text-3xl font-bold mb-3">Join the waitlist</h2>
          <p className="text-zinc-400 mb-8">Be first when we open the next cohort of early users.</p>
          {joined ? (
            <p className="text-emerald-400 font-medium">You're on the list. We'll be in touch.</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); if (email.trim()) setJoined(true) }} className="flex flex-col sm:flex-row gap-3">
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@startup.com" className="flex-1 rounded-lg bg-zinc-900 border border-zinc-700 px-4 py-3 text-sm focus:outline-none focus:border-emerald-500" />
              <button type="submit" className="px-6 py-3 rounded-lg bg-emerald-500 text-zinc-950 font-semibold hover:bg-emerald-400">Join</button>
            </form>
          )}
        </section>
      </main>

      <footer className="border-t border-zinc-800 py-8 text-center text-sm text-zinc-500">
        Nova · Built in Manidhar Web Lab · {new Date().getFullYear()}
      </footer>
    </div>
  )
}
