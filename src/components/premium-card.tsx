"use client"

import { type LucideIcon } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface PremiumCardProps {
  title: string
  description: string
  icon: LucideIcon
  color: "emerald" | "blue" | "rose" | "amber" | "indigo" | "slate"
  className?: string
}

const colorStyles = {
  emerald: "border-emerald-500/20 text-emerald-400 group-hover:border-emerald-500/50 glow-emerald",
  blue: "border-blue-500/20 text-blue-400 group-hover:border-blue-500/50 glow-blue",
  rose: "border-rose-500/20 text-rose-400 group-hover:border-rose-500/50 shadow-[0_0_30px_-10px_rgba(244,63,94,0.3)]",
  amber: "border-amber-500/20 text-amber-400 group-hover:border-amber-500/50 shadow-[0_0_30px_-10px_rgba(245,158,11,0.3)]",
  indigo: "border-indigo-500/20 text-indigo-400 group-hover:border-indigo-500/50 shadow-[0_0_30px_-10px_rgba(99,102,241,0.3)]",
  slate: "border-slate-500/20 text-slate-400 group-hover:border-slate-500/50 shadow-[0_0_30px_-10px_rgba(148,163,184,0.3)]",
}

export function PremiumCard({ title, description, icon: Icon, color, className }: PremiumCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={cn(
        "group relative p-8 rounded-3xl border glass transition-all duration-500",
        colorStyles[color],
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent rounded-3xl pointer-events-none" />
      
      <div className="relative z-10 space-y-6">
        <div className={cn(
          "h-16 w-16 rounded-2xl flex items-center justify-center bg-white/5 border border-white/10 shadow-inner group-hover:scale-110 transition-transform duration-500",
        )}>
          <Icon className="h-8 w-8" />
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-black tracking-tight text-white uppercase group-hover:text-gradient transition-all duration-500">
            {title}
          </h3>
          <p className="text-slate-400 font-medium leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  )
}
