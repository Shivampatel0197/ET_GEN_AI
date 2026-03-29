"use client"

import React from 'react'
import { ShieldAlert, FileText, CheckCircle2, ChevronRight, Hash, Clock } from 'lucide-react'

const AUDIT_LOGS = [
   { id: 1, action: "News Detection", agent: "Market Scout", status: "Success", timestamp: "23:28:01", data: "Source: economictimes.com/markets/iran-israel-conflict-live-updates" },
   { id: 2, action: "Portfolio Cross-Check", agent: "Logic Auditor", status: "Match Found", timestamp: "23:28:05", data: "Detected SBI holding (200 qty) exposed to PSU Sector Index dip (-3.2%)." },
   { id: 3, action: "Tax-Harvesting Calc", agent: "Tax Wizard", status: "Opportunity", timestamp: "23:28:12", data: "Unrealized Loss: ₹12,400. Harvesting logic: Section 112A offset. Potential Savings: ₹1,860." },
   { id: 4, action: "Risk Validation", agent: "Guardian", status: "Passed", timestamp: "23:28:20", data: "No stop-loss breach. Recommended defensive rotation to Pharma (low correlation)." },
]

export default function AuditTrail() {
   return (
      <main className="min-h-screen p-12 max-w-5xl mx-auto space-y-12">
         <header className="space-y-4">
            <h1 className="text-4xl font-bold flex items-center gap-4">
               <FileText className="text-accent" size={40} /> THE AUDIT TRAIL
            </h1>
            <p className="text-slate-400">Decision Trace Log for TraceID: <span className="font-mono text-accent">8B-72X-91</span></p>
         </header>

         <div className="space-y-4">
            {AUDIT_LOGS.map((log, i) => (
               <div key={log.id} className="glass-card border-l-4 border-l-slate-700 hover:border-l-accent group p-6 flex items-start gap-8">
                  <div className="flex flex-col items-center gap-2 pt-1 font-mono text-[10px] text-slate-500">
                     <Hash size={12} />
                     <span>00{log.id}</span>
                  </div>

                  <div className="flex-1 space-y-4">
                     <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold">{log.action}</h3>
                        <span className="flex items-center gap-2 text-xs font-mono bg-accent/10 py-1 px-3 rounded-full text-accent uppercase">
                           <CheckCircle2 size={14} /> {log.status}
                        </span>
                     </div>

                     <div className="grid grid-cols-2 gap-8 text-sm bg-slate-800/30 p-4 rounded-xl">
                        <div className="space-y-1">
                           <p className="text-slate-500 font-mono text-[10px] uppercase">Agent Subsystem</p>
                           <p className="font-bold flex items-center gap-2"><ShieldAlert size={14} className="text-accent" /> {log.agent}</p>
                        </div>
                        <div className="space-y-1">
                           <p className="text-slate-500 font-mono text-[10px] uppercase">Execution Window</p>
                           <p className="font-bold flex items-center gap-2"><Clock size={14} /> {log.timestamp}</p>
                        </div>
                     </div>

                     <div className="space-y-1">
                        <p className="text-slate-500 font-mono text-[10px] uppercase">Diagnostic Data Payload</p>
                        <p className="text-sm font-mono text-slate-400 italic">"{log.data}"</p>
                     </div>
                  </div>

                  <div className="flex items-center text-slate-700 group-hover:text-accent transition-colors">
                     <ChevronRight size={32} />
                  </div>
               </div>
            ))}
         </div>

         <footer className="pt-8 border-t border-slate-800 text-[11px] font-mono text-slate-600 flex justify-between">
            <span>Trace 8B-72X-91 // Generated at 2026-03-28 23:45:01</span>
            <span>Hash: 0x9f7e...a2b3</span>
         </footer>
      </main>
   )
}
