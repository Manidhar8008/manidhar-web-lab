import { motion } from 'framer-motion'

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-xl text-center"
      >
        <p className="text-cyan-400 text-sm font-medium tracking-wide mb-3">REACT + TAILWIND + VITE</p>
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">Start building</h1>
        <p className="text-slate-400 mb-8">
          Production-ready starter from Manidhar Web Lab. Edit <code className="text-cyan-300">src/App.jsx</code> and ship.
        </p>
        <a
          href="https://github.com/Manidhar8008/manidhar-web-lab"
          className="inline-flex px-6 py-3 rounded-lg bg-cyan-500 text-slate-950 font-semibold hover:bg-cyan-400 transition"
        >
          View Lab
        </a>
      </motion.div>
    </div>
  )
}
