"use client"

import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

interface DeviceMockupProps {
  type: "laptop" | "mobile"
  children: React.ReactNode
  className?: string
}

export function DeviceMockup({ type, children, className }: DeviceMockupProps) {
  if (type === "mobile") {
    return (
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className={cn("relative w-[280px] h-[580px] bg-zinc-900 rounded-[3rem] border-[8px] border-zinc-800 shadow-2xl p-4 overflow-hidden ring-1 ring-white/10", className)}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-zinc-800 rounded-b-2xl z-20" />
        <div className="w-full h-full bg-slate-950 rounded-[2rem] overflow-hidden relative">
          {children}
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      className={cn("relative w-full max-w-4xl flex flex-col items-center", className)}
    >
      {/* Screen */}
      <div className="w-full aspect-video bg-zinc-900 rounded-t-2xl border-[8px] border-zinc-800 shadow-2xl p-2 relative overflow-hidden ring-1 ring-white/10">
        <div className="w-full h-full bg-slate-950 rounded-lg overflow-hidden relative">
          {children}
        </div>
      </div>
      
      {/* Base */}
      <div className="w-[110%] h-4 bg-zinc-800 rounded-b-xl shadow-lg relative z-0 -mt-1 ring-1 ring-white/10" />
      <div className="w-24 h-1 bg-zinc-700/50 rounded-b-xl mx-auto z-10" />
    </motion.div>
  )
}
