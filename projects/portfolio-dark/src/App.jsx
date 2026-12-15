import { useState } from 'react'
import { motion } from 'framer-motion'

const projects = [
  { title: 'Aether AI', tag: 'SaaS Landing', blurb: 'Dark glassmorphism landing with Framer Motion and conversion-focused sections.', href: '../ai-saas-landing/' },
  { title: 'Nova MVP', tag: 'Startup', blurb: 'Minimal waitlist + feature shell for validating product ideas in days.', href: '../startup-mvp/' },
  { title: 'LedgerX', tag: 'Fintech UI', blurb: 'Dashboard UI for balances, activity, and alerts — chart-ready layout.', href: '../fintech-dashboard/' },
  { title: 'Apex Studio', tag: 'Agency', blurb: 'Bold agency site with services, work grid, and contact CTA.', href: '../agency-site/' },
]

const skills = ['React', 'Vite', 'Tailwind', 'Framer Motion', 'Node', 'Design systems', 'Performance']

export default function App() {
  const [dark, setDark] = useState(true)

  return (
    <div className={dark ? 'min-h-screen bg-neutral-950 text-neutral-100' : 'min-h-screen bg-neutral-50 text-neutral-900'}>
      <header className={`sticky top-0 z-20 border-b backdrop-blur ${dark ? 'border-neutral-800 bg-neutral-950/80' : 'border-neutral-200 bg-white/80'}`}>
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
          <span className="font-semibold tracking-tight">Manidhar</span>
          <div className="flex items-center gap-4">
            <nav className={`hidden sm:flex gap-5 text-sm ${dark ? 'text-neutral-400' : 'text-neutral-600'}`}>
              <a href="#work" className="hover:opacity-100 opacity-80">Work</a>
              <a href="#about" className="hover:opacity-100 opacity-80">About</a>
              <a href="#contact" className="hover:opacity-100 opacity-80">Contact</a>
            </nav>
            <button type="button" onClick={() => setDark((d) => !d)} className={`text-xs px-3 py-1.5 rounded-full border ${dark ? 'border-neutral-700' : 'border-neutral-300'}`} aria-label="Toggle theme">
              {dark ? 'Light' : 'Dark'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4">
        <section className="pt-20 pb-16">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`text-sm font-medium mb-3 ${dark ? 'text-violet-400' : 'text-violet-600'}`}>PRODUCT ENGINEER · WEB LAB</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">I build fast, beautiful products that convert.</motion.h1>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className={`text-lg max-w-2xl mb-8 ${dark ? 'text-neutral-400' : 'text-neutral-600'}`}>
            Senior product engineer running a private web laboratory — landing pages, SaaS UIs, and MVPs shipped in days with React, Vite, and Tailwind.
          </motion.p>
          <motion.a href="#contact" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="inline-flex px-5 py-2.5 rounded-lg bg-violet-600 text-white font-medium hover:bg-violet-500">Start a project</motion.a>
        </section>

        <section id="work" className="py-12">
          <h2 className="text-xl font-semibold mb-6">Selected work</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {projects.map((p, i) => (
              <motion.a key={p.title} href={p.href} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className={`block rounded-2xl border p-5 transition hover:-translate-y-0.5 ${dark ? 'border-neutral-800 bg-neutral-900/40 hover:border-violet-500/40' : 'border-neutral-200 bg-white hover:border-violet-300'}`}>
                <span className={`text-xs font-medium ${dark ? 'text-violet-400' : 'text-violet-600'}`}>{p.tag}</span>
                <h3 className="font-semibold mt-1 mb-2">{p.title}</h3>
                <p className={`text-sm ${dark ? 'text-neutral-400' : 'text-neutral-600'}`}>{p.blurb}</p>
              </motion.a>
            ))}
          </div>
        </section>

        <section id="about" className="py-12">
          <h2 className="text-xl font-semibold mb-4">About</h2>
          <p className={`mb-6 leading-relaxed ${dark ? 'text-neutral-400' : 'text-neutral-600'}`}>
            I specialize in production-ready interfaces: Lighthouse-friendly, motion that respects performance, and design systems you can grow. This portfolio is part of the open Manidhar Web Lab monorepo.
          </p>
          <div className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <span key={s} className={`text-xs px-3 py-1 rounded-full border ${dark ? 'border-neutral-700 text-neutral-300' : 'border-neutral-300 text-neutral-700'}`}>{s}</span>
            ))}
          </div>
        </section>

        <section id="contact" className="py-16 text-center">
          <h2 className="text-2xl font-bold mb-3">Let's build something</h2>
          <p className={`mb-6 ${dark ? 'text-neutral-400' : 'text-neutral-600'}`}>Open to product builds, landing systems, and design-engineering partnerships.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="https://github.com/Manidhar8008/manidhar-web-lab" target="_blank" rel="noreferrer" className="px-5 py-2.5 rounded-lg bg-violet-600 text-white font-medium hover:bg-violet-500">GitHub</a>
            <a href="https://x.com/ManidharPati" target="_blank" rel="noreferrer" className={`px-5 py-2.5 rounded-lg border font-medium ${dark ? 'border-neutral-700' : 'border-neutral-300'}`}>X / Twitter</a>
          </div>
        </section>
      </main>

      <footer className={`border-t py-8 text-center text-sm ${dark ? 'border-neutral-800 text-neutral-500' : 'border-neutral-200 text-neutral-500'}`}>
        © {new Date().getFullYear()} Manidhar · Web Product Laboratory
      </footer>
    </div>
  )
}
