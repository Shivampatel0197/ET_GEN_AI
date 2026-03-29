"use client"

import React, { useState, useEffect } from 'react'
import { 
  TrendingDown, 
  TrendingUp, 
  ShieldCheck, 
  Search, 
  Zap, 
  Activity, 
  ArrowRight,
  Info,
  Clock,
  AlertTriangle,
  CheckCircle2
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

// --- Mock Data ---
const USER_PORTFOLIO = [
  { ticker: "RELIANCE", shares: 40, avg_price: 2950, current_price: 2980, color: '#3b82f6' },
  { ticker: "TATA MOTORS", shares: 150, avg_price: 980, current_price: 932, color: '#f59e0b' }, // News Impacted
  { ticker: "HDFC BANK", shares: 80, avg_price: 1450, current_price: 1475, color: '#8b5cf6' },
  { ticker: "SBI", shares: 200, avg_price: 760, current_price: 712, color: '#ef4444' }, // News Impacted
]

const ET_NEWS_FEED = [
  { id: 1, title: "Sensex drops 1600+ pts on Iran-Israel conflict escalation.", time: "2m ago", impact: "High" },
  { id: 2, title: "FII outflows cross ₹1.27 Lakh Crore in March 2026.", time: "15m ago", impact: "Medium" },
  { id: 3, title: "PSU Banks face sell-off pressure; Nifty PSU Bank index down 3.5%.", time: "25m ago", impact: "High" },
]

export default function SentinelDashboard() {
  const [step, setStep] = useState(0) // 0: Idle, 1: Scanning, 2: Found Signal, 3: Calculating, 4: Suggestion
  const [logs, setLogs] = useState<string[]>(["[SCOUT]: System Active. Waiting for ET Market Signals..."])

  const MARKET_INDICES = [
    { name: "SENSEX", price: "73,583.22", change: "-1,690.23", changePct: "-2.24%", variant: 'down' },
    { name: "NIFTY 50", price: "22,345.10", change: "-412.05", changePct: "-1.81%", variant: 'down' },
    { name: "USD/INR", price: "94.12", change: "+0.45", changePct: "+0.48%", variant: 'up' },
  ]
  
  // Simulation Loop
  useEffect(() => {
    if (step === 0) return

    const timers = [
      setTimeout(() => setLogs(prev => [...prev, "[SCOUT]: Detected Geopolitical Flare-up on ET Markets. Scanning Portfolio..."]), 1000),
      setTimeout(() => {
        setLogs(prev => [...prev, "🚨 [AUDITOR]: Match Found! TATA MOTORS and SBI exposed to current sell-off."])
        setStep(2)
      }, 2500),
      setTimeout(() => {
        setLogs(prev => [...prev, "✨ [WIZARD]: Calculating Tax-Alpha impact for ₹29,000 Unrealized Loss..."])
        setStep(3)
      }, 4500),
      setTimeout(() => {
        setLogs(prev => [...prev, "🛡️ [SENTINEL]: Risk Assessment Complete. Decision ready."])
        setStep(4)
      }, 6500),
    ]

    return () => timers.forEach(t => clearTimeout(t))
  }, [step])

  const startAnalysis = () => {
    setStep(1)
    setLogs(["[SCOUT]: Manual Scan Triggered..."])
  }

  return (
    <main className="min-h-screen p-8 max-w-7xl mx-auto space-y-8">
      {/* Market Bar */}
      <div className="flex gap-8 overflow-hidden bg-slate-900/50 p-2 rounded-lg border border-slate-800 whitespace-nowrap animate-in fade-in duration-1000">
         {MARKET_INDICES.map(idx => (
           <div key={idx.name} className="flex items-center gap-2 text-[10px] font-mono">
              <span className="text-slate-500">{idx.name}</span>
              <span className="font-bold">{idx.price}</span>
              <span className={idx.variant === 'up' ? 'text-green-400' : 'text-red-400'}>{idx.change} ({idx.changePct})</span>
           </div>
         ))}
         <div className="flex-1 text-right text-[10px] text-accent animate-pulse font-mono tracking-widest pl-12">
            LIVE // MARKET FEED ACTIVE // SOURCE: ET
         </div>
      </div>

      {/* Header */}
      <header className="flex justify-between items-center">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-accent" size={32} />
            <h1 className="text-3xl font-extrabold tracking-tight">ET-SENTINEL <span className="text-xs font-mono opacity-50 uppercase tracking-widest pl-2 font-light">v1.2 // Autonomous Guardian</span></h1>
          </div>
          <p className="text-slate-400 font-light pl-10">Monitoring <span className="text-accent">economictimes.com</span> for your financial safety.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
             <span className="text-xs font-mono text-accent flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" /> SYSTEM READY
             </span>
             <span className="text-[10px] text-slate-500 font-mono tracking-widest">TRACE_ID: 8B-72X-91</span>
          </div>
          <button 
            onClick={startAnalysis}
            className="btn-sentinel flex items-center gap-2 h-12"
            disabled={step > 0 && step < 4}
          >
            {step === 0 ? "SCAN PORTFOLIO" : step < 4 ? <Activity className="animate-spin" /> : "SCAN AGAIN"}
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Signals */}
        <section className="space-y-6">
          <div className="glass-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Search size={18} className="text-accent" /> LIVE SIGNALS
              </h2>
              <span className="text-xs font-mono opacity-40">ET MARKETS FEED</span>
            </div>
            <div className="space-y-4">
              {ET_NEWS_FEED.map(news => (
                <div key={news.id} className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-slate-600 transition-colors cursor-pointer group">
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${news.impact === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                      {news.impact} IMPACT
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono italic group-hover:text-slate-300 transition-colors">{news.time}</span>
                  </div>
                  <h3 className="text-sm font-medium leading-tight group-hover:text-accent transition-colors">{news.title}</h3>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card relative overflow-hidden">
             <div className="relative z-10">
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <Zap size={18} className="text-accent" /> AGENT COGNITION
                </h2>
                <div className="h-48 overflow-y-auto space-y-2 font-mono text-[11px] CustomScroll">
                    {logs.map((log, i) => (
                        <p key={i} className={`${log.startsWith('🚨') ? 'text-red-400' : log.startsWith('✅') ? 'text-accent' : 'text-slate-400'} animate-in slide-in-from-bottom-2`}>
                            {log}
                        </p>
                    ))}
                    {step > 0 && step < 4 && (
                        <div className="flex items-center gap-2 text-accent mt-2">
                            <div className="w-1 h-3 bg-accent thinking-dot" />
                            <span className="animate-pulse">Thinking...</span>
                        </div>
                    )}
                </div>
             </div>
          </div>
        </section>

        {/* Center: Portfolio Impact */}
        <section className="lg:col-span-2 space-y-8">
          <div className="glass-card grid grid-cols-1 md:grid-cols-4 gap-6 relative group">
            {USER_PORTFOLIO.map(stock => (
               <div key={stock.ticker} className="space-y-2">
                  <span className="text-xs font-mono text-slate-500 tracking-widest">{stock.ticker}</span>
                  <div className="flex items-end gap-2">
                    <span className="text-2xl font-bold">₹{stock.current_price}</span>
                    <span className={`text-xs mb-1 flex items-center ${stock.current_price >= stock.avg_price ? 'text-green-400' : 'text-red-400'}`}>
                       {stock.current_price >= stock.avg_price ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                       {Math.abs(((stock.current_price - stock.avg_price) / stock.avg_price) * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                     <div 
                        className="h-full transition-all duration-1000" 
                        style={{ width: '60%', backgroundColor: stock.color, opacity: 0.6 }} 
                     />
                  </div>
               </div>
            ))}
          </div>

          <AnimatePresence>
            {step === 4 && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {/* Decision Card */}
                <div className="glass-card border-accent bg-accent/5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-accent text-black p-2 rounded-lg">
                       <Zap size={24} />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold">TAX-HARVESTING OPPORTUNITY</h2>
                        <span className="text-[10px] text-accent font-mono tracking-widest bg-accent/20 px-2 py-0.5 rounded">ALGO_SIGNAL_04</span>
                    </div>
                  </div>
                  
                  <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                    Geopolitical volatility in PSU Banks has created a temporary dip. Selling <span className="text-white font-bold">SBI (200 Shares)</span> now allows you to offset capital gains, saving <span className="text-accent font-bold">₹5,200 in STCG tax</span> while re-entering a defensive play (e.g., Pharma).
                  </p>

                  <div className="flex items-center gap-4">
                     <button className="flex-1 btn-sentinel text-sm py-2">EXECUTE HARVEST</button>
                     <button className="px-4 py-2 border border-slate-700 rounded-full text-xs hover:bg-slate-800 transition-colors">WHY THIS?</button>
                  </div>
                </div>

                {/* Alpha Insights */}
                <div className="space-y-4">
                   <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 flex gap-4">
                      <div className="bg-blue-500/20 p-2 rounded-lg h-10 w-10 flex items-center justify-center text-blue-400">
                         <TrendingUp size={20} />
                      </div>
                      <div>
                         <h4 className="font-bold text-sm">DEFENSIVE ROTATION</h4>
                         <p className="text-xs text-slate-400 leading-tight">Historical analysis shows PSU selloffs are followed by Pharma rallies. Target: <span className="text-white">AJANTPHARM</span> (+4.2% predicted).</p>
                      </div>
                   </div>

                   <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 flex gap-4">
                      <div className="bg-purple-500/20 p-2 rounded-lg h-10 w-10 flex items-center justify-center text-purple-400">
                         <Activity size={20} />
                      </div>
                      <div>
                         <h4 className="font-bold text-sm">RISK SCORE: LOW</h4>
                         <p className="text-xs text-slate-400 leading-tight">Total Portfolio Risk down 1.2% upon proposed rebalancing. No stop-loss breach.</p>
                      </div>
                   </div>

                   <div className="text-[10px] font-mono text-slate-600 flex items-center gap-2 pl-2">
                       <Info size={12} /> Decision based on 4 ET Sources and 12-Month Market History.
                   </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Background Placeholder for Empty State */}
          {step < 4 && (
             <div className="glass-card h-80 flex flex-col items-center justify-center text-center space-y-4 opacity-50">
                <div className="p-6 rounded-full bg-slate-800 border-2 border-dashed border-slate-700">
                   <ShieldCheck size={48} className="text-slate-600" />
                </div>
                <div>
                   <h3 className="text-xl font-bold text-slate-600">WATCHING GARDEN...</h3>
                   <p className="text-sm text-slate-700">Sentinel agents are active in the background. No critical portfolio movement detected.</p>
                </div>
             </div>
          )}
        </section>
      </div>
      
      {/* Footer Info */}
      <footer className="pt-12 flex justify-between items-end border-t border-slate-800/50">
          <div className="flex gap-12">
             <div className="space-y-1">
                <span className="text-[10px] text-slate-500 font-mono tracking-widest block">NETWORK STATUS</span>
                <span className="text-xs font-bold flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-accent" /> ET MARKETS CONNECTED</span>
             </div>
             <div className="space-y-1">
                <span className="text-[10px] text-slate-500 font-mono tracking-widest block">LAST SYNC</span>
                <span className="text-xs font-bold flex items-center gap-1"><Clock size={12} /> MAR 28, 2026 // 23:30</span>
             </div>
          </div>
          <p className="text-[10px] font-mono text-slate-500">© 2026 // ET HACKATHON // ORIGINAL ASSET</p>
      </footer>
    </main>
  )
}
