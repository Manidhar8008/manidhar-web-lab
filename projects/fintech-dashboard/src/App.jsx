import { motion } from 'framer-motion'

const stats = [
  { label: 'Total balance', value: '$128,430.12', delta: '+4.2%', up: true },
  { label: 'This month', value: '$12,840.00', delta: '+12.1%', up: true },
  { label: 'Pending', value: '$2,150.00', delta: '3 items', up: null },
  { label: 'Savings rate', value: '28%', delta: '+2 pts', up: true },
]

const activity = [
  { name: 'Stripe payout', amount: '+$4,200.00', time: '2h ago', type: 'in' },
  { name: 'AWS Infrastructure', amount: '-$312.40', time: '5h ago', type: 'out' },
  { name: 'Client retainer — Acme', amount: '+$8,000.00', time: 'Yesterday', type: 'in' },
  { name: 'Notion Team', amount: '-$20.00', time: 'Yesterday', type: 'out' },
  { name: 'Transfer to Vault', amount: '-$1,500.00', time: '2 days ago', type: 'out' },
]

const alerts = [
  { level: 'info', text: 'Monthly statement ready for download.' },
  { level: 'warn', text: 'Card ending 4242 expires in 18 days.' },
]

const chartBars = [40, 55, 48, 70, 62, 85, 78, 92, 88, 95, 80, 100]

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="flex min-h-screen">
        <aside className="hidden md:flex w-56 flex-col border-r border-slate-800 bg-slate-950/80 p-4">
          <div className="flex items-center gap-2 mb-8 px-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-600 flex items-center justify-center text-sm font-bold text-slate-950">L</div>
            <span className="font-semibold">LedgerX</span>
          </div>
          <nav className="flex flex-col gap-1 text-sm">
            {['Overview', 'Accounts', 'Transfers', 'Cards', 'Reports', 'Settings'].map((item, i) => (
              <a key={item} href="#" className={`px-3 py-2 rounded-lg ${i === 0 ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-900'}`}>{item}</a>
            ))}
          </nav>
          <div className="mt-auto px-2 text-xs text-slate-500">Demo UI · Web Lab</div>
        </aside>

        <div className="flex-1 flex flex-col">
          <header className="h-14 border-b border-slate-800 flex items-center justify-between px-4 sm:px-6">
            <h1 className="font-semibold">Overview</h1>
            <div className="flex items-center gap-3">
              <button type="button" className="text-sm px-3 py-1.5 rounded-lg border border-slate-700 hover:border-teal-500/50">Export</button>
              <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-medium">MP</div>
            </div>
          </header>

          <main className="p-4 sm:p-6 space-y-6 max-w-6xl">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((s, i) => (
                <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
                  <p className="text-xs text-slate-400 mb-1">{s.label}</p>
                  <p className="text-xl font-semibold tracking-tight">{s.value}</p>
                  <p className={`text-xs mt-1 ${s.up === true ? 'text-teal-400' : s.up === false ? 'text-rose-400' : 'text-slate-500'}`}>{s.delta}</p>
                </motion.div>
              ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="lg:col-span-2 rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-semibold">Cash flow</h2>
                  <span className="text-xs text-slate-500">Last 12 weeks</span>
                </div>
                <div className="flex items-end gap-2 h-40">
                  {chartBars.map((h, i) => (
                    <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: 0.2 + i * 0.03, duration: 0.4 }} className="flex-1 rounded-t bg-gradient-to-t from-teal-600/80 to-cyan-400/90 min-w-0" title={`Week ${i + 1}`} />
                  ))}
                </div>
              </motion.section>

              <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
                <h2 className="font-semibold mb-4">Alerts</h2>
                <ul className="space-y-3">
                  {alerts.map((a) => (
                    <li key={a.text} className={`text-sm rounded-lg px-3 py-2 border ${a.level === 'warn' ? 'border-amber-500/30 bg-amber-500/10 text-amber-200' : 'border-slate-700 bg-slate-800/50 text-slate-300'}`}>{a.text}</li>
                  ))}
                </ul>
              </motion.section>
            </div>

            <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="rounded-2xl border border-slate-800 bg-slate-900/50 overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
                <h2 className="font-semibold">Recent activity</h2>
                <button type="button" className="text-xs text-teal-400 hover:text-teal-300">View all</button>
              </div>
              <ul>
                {activity.map((row) => (
                  <li key={row.name + row.time} className="px-5 py-3 flex items-center justify-between border-b border-slate-800/80 last:border-0 text-sm">
                    <div>
                      <p className="font-medium">{row.name}</p>
                      <p className="text-xs text-slate-500">{row.time}</p>
                    </div>
                    <span className={row.type === 'in' ? 'text-teal-400 font-medium' : 'text-slate-300'}>{row.amount}</span>
                  </li>
                ))}
              </ul>
            </motion.section>
          </main>
        </div>
      </div>
    </div>
  )
}
