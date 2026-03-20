"use client"

import Link from "next/link"
import { ShieldCheck, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

export function Navbar() {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 p-4 md:p-6"
    >
      <div className="max-w-7xl mx-auto">
        <nav className="bg-slate-950/80 backdrop-blur-3xl border border-white/10 rounded-[2rem] px-6 py-4 flex items-center justify-between shadow-2xl shadow-emerald-500/5">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="h-10 w-10 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:rotate-12 transition-transform">
              <ShieldCheck className="text-white h-6 w-6" />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase group-hover:text-emerald-400 transition-colors">
              Simonton
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm font-bold text-slate-400 hover:text-white transition-colors uppercase tracking-tight">Recursos</Link>
            <Link href="#workflow" className="text-sm font-bold text-slate-400 hover:text-white transition-colors uppercase tracking-tight">Fluxo</Link>
            <Link href="#pricing" className="text-sm font-bold text-slate-400 hover:text-white transition-colors uppercase tracking-tight">Preços</Link>
          </div>

          <Link 
            href="https://wa.me/your-number" 
            className="bg-white text-slate-950 px-6 py-2.5 rounded-2xl font-black text-xs uppercase tracking-tight flex items-center gap-2 hover:bg-emerald-50 transition-colors shadow-lg"
          >
            Falar com Consultor
            <ArrowRight className="h-4 w-4" />
          </Link>
        </nav>
      </div>
    </motion.header>
  )
}
