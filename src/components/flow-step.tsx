"use client"

import { type LucideIcon, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface FlowStepProps {
  number: number
  title: string
  description: string
  icon: LucideIcon
  isLast?: boolean
  className?: string
}

export function FlowStep({ number, title, description, icon: Icon, isLast, className }: FlowStepProps) {
  return (
    <div className={cn("relative flex flex-col items-center text-center group", className)}>
      <motion.div 
        whileHover={{ scale: 1.1, rotate: 5 }}
        className="h-20 w-20 rounded-3xl bg-emerald-500 text-white flex items-center justify-center shadow-2xl shadow-emerald-500/20 ring-4 ring-slate-950 z-10 relative"
      >
        <Icon className="h-10 w-10" />
        <div className="absolute -top-3 -right-3 h-8 w-8 rounded-full bg-white text-slate-950 flex items-center justify-center text-xs font-black shadow-lg">
          {number}
        </div>
      </motion.div>

      <div className="mt-6 space-y-2">
        <h4 className="text-lg font-black uppercase tracking-tight text-white group-hover:text-emerald-400 transition-colors">
          {title}
        </h4>
        <p className="text-sm text-slate-400 font-medium leading-relaxed max-w-[200px] mx-auto">
          {description}
        </p>
      </div>

      {!isLast && (
        <div className="hidden lg:block absolute top-10 left-[calc(50%+5rem)] w-[calc(100%-10rem)] border-t-2 border-dashed border-slate-800">
          <ArrowRight className="absolute -right-2 -top-2.5 h-5 w-5 text-slate-700" />
        </div>
      )}
    </div>
  )
}
