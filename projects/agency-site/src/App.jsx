import { motion } from 'framer-motion'

const services = [
  { title: 'Brand systems', desc: 'Identity, voice, and component libraries that scale with your product.' },
  { title: 'Product design', desc: 'From discovery to high-fidelity flows — UX that ships with engineering.' },
  { title: 'Web experiences', desc: 'Marketing sites and launches optimized for speed and conversion.' },
  { title: 'Motion & craft', desc: 'Subtle interaction design that feels premium without costing performance.' },
]

const work = [
  { client: 'Northline', type: 'Rebrand + site', year: '2025' },
  { client: 'Pulse Analytics', type: 'SaaS marketing', year: '2025' },
  { client: 'Harbor Bank', type: 'Design system', year: '2024' },
  { client: 'Kinetic Labs', type: 'Launch campaign', year: '2024' },
]

const team = [
  { name: 'Alex Rivera', role: 'Creative Director' },
  { name: 'Sam Okonkwo', role: 'Product Design' },
  { name: 'Jordan Lee', role: 'Engineering' },
]

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <header className="fixed inset-x-0 top-0 z-30 border-b border-white/10 bg-black/70 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <span className="text-lg font-semibold tracking-tight">Apex</span>
          <nav className="hidden md:flex gap-8 text-sm text-white/60">
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#work" className="hover:text-white">Work</a>
            <a href="#team" className="hover:text-white">Team</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
          <a href="#contact" className="text-sm px-4 py-2 rounded-full bg-white text-black font-medium hover:bg-neutral-200">Start a project</a>
        </div>
      </header>

      <section className="min-h-screen flex items-center pt-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-fuchsia-900/40 via-black to-black" />
        <div className="max-w-6xl mx-auto relative w-full py-24">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-fuchsia-300 text-sm font-medium tracking-widest uppercase mb-6">Creative agency</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="text-5xl sm:text-7xl font-bold tracking-tight max-w-3xl leading-[1.05] mb-8">We design brands that move markets.</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-white/60 max-w-xl mb-10">Apex Studio pairs strategy, design, and engineering to ship memorable product experiences — not just decks.</motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="flex flex-wrap gap-4">
            <a href="#work" className="px-6 py-3 rounded-full bg-white text-black font-semibold hover:bg-neutral-200">View selected work</a>
            <a href="#services" className="px-6 py-3 rounded-full border border-white/20 hover:border-white/50">Our services</a>
          </motion.div>
        </div>
      </section>

      <section id="services" className="max-w-6xl mx-auto px-4 py-24">
        <h2 className="text-3xl font-bold mb-12">Services</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="p-8 rounded-3xl border border-white/10 bg-white/[0.02] hover:border-fuchsia-500/40 transition">
              <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
              <p className="text-white/50 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="work" className="border-y border-white/10 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto px-4 py-24">
          <h2 className="text-3xl font-bold mb-12">Selected work</h2>
          <ul className="divide-y divide-white/10">
            {work.map((w, i) => (
              <motion.li key={w.client} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 group cursor-default">
                <span className="text-2xl font-semibold group-hover:text-fuchsia-300 transition">{w.client}</span>
                <span className="text-white/40 text-sm">{w.type}</span>
                <span className="text-white/30 text-sm tabular-nums">{w.year}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <section id="team" className="max-w-6xl mx-auto px-4 py-24">
        <h2 className="text-3xl font-bold mb-12">Team</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {team.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="rounded-3xl border border-white/10 p-6 text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-fuchsia-500 to-orange-400 mx-auto mb-4" />
              <h3 className="font-semibold">{t.name}</h3>
              <p className="text-sm text-white/40">{t.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="contact" className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h2 className="text-4xl font-bold mb-4">Have a brief?</h2>
        <p className="text-white/50 mb-8">Tell us about the brand, the timeline, and the outcome you need.</p>
        <a href="mailto:hello@apex.studio" className="inline-flex px-8 py-4 rounded-full bg-fuchsia-500 text-white font-semibold hover:bg-fuchsia-400">hello@apex.studio</a>
      </section>

      <footer className="border-t border-white/10 py-10 text-center text-sm text-white/30">
        Apex Studio · Demo from Manidhar Web Lab · {new Date().getFullYear()}
      </footer>
    </div>
  )
}
