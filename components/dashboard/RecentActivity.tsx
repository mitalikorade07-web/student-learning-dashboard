'use client'

import { motion } from 'framer-motion'
import { CalendarDays, CheckCircle2, Star, BarChart2, Trophy, Flame } from 'lucide-react'
import { formatTimeAgo } from '@/lib/utils'
import type { ActivityItem } from '@/types'

const ACTIVITY_CONFIG = {
  lesson: {
    icon: CheckCircle2,
    bg: 'rgba(34,197,94,0.12)',
    color: '#22c55e',
    border: 'rgba(34,197,94,0.2)',
    glow: 'rgba(34,197,94,0.2)',
  },
  quiz: {
    icon: Star,
    bg: 'rgba(234,179,8,0.12)',
    color: '#eab308',
    border: 'rgba(234,179,8,0.2)',
    glow: 'rgba(234,179,8,0.2)',
  },
  progress: {
    icon: BarChart2,
    bg: 'rgba(79,142,247,0.12)',
    color: '#4f8ef7',
    border: 'rgba(79,142,247,0.2)',
    glow: 'rgba(79,142,247,0.2)',
  },
  badge: {
    icon: Trophy,
    bg: 'rgba(139,92,246,0.12)',
    color: '#8b5cf6',
    border: 'rgba(139,92,246,0.2)',
    glow: 'rgba(139,92,246,0.2)',
  },
  streak: {
    icon: Flame,
    bg: 'rgba(249,115,22,0.12)',
    color: '#f97316',
    border: 'rgba(249,115,22,0.2)',
    glow: 'rgba(249,115,22,0.2)',
  },
}

function ActivityRow({ item, index }: { item: ActivityItem; index: number }) {
  const config = ACTIVITY_CONFIG[item.type]
  const Icon = config.icon
  return (
    <motion.div
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.6 + index * 0.07, type: 'spring', stiffness: 300, damping: 20 }}
      className="flex items-start gap-3 py-2.5"
    >
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
        style={{
          background: config.bg,
          border: `1px solid ${config.border}`,
          boxShadow: `0 0 10px ${config.glow}`,
        }}
      >
        <Icon size={15} style={{ color: config.color }} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white">{item.title}</p>
        <p className="text-xs text-[#8892b0] truncate">{item.subtitle}</p>
      </div>
      <span className="text-xs text-[#4a5568] whitespace-nowrap pt-0.5">
        {formatTimeAgo(item.hours_ago)}
      </span>
    </motion.div>
  )
}

export default function RecentActivity({ items }: { items: ActivityItem[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.45 }}
      className="glass-card p-5"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <CalendarDays size={16} className="text-[#4f8ef7]" />
          <h2 className="text-base font-semibold text-white">Recent Activity</h2>
        </div>
        <button className="text-xs text-[#4f8ef7] hover:text-[#60a5fa] transition-colors font-medium">
          View All
        </button>
      </div>

      <div className="divide-y divide-white/[0.04]">
        {items.map((item, i) => (
          <ActivityRow key={item.id} item={item} index={i} />
        ))}
      </div>
    </motion.div>
  )
}
