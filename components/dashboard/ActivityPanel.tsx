'use client'

import { motion } from 'framer-motion'
import { Activity } from 'lucide-react'
import { useEffect, useState } from 'react'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const ACTIVITY = [true, true, true, true, true, false, false]

function AnimatedProgressBar({ value }: { value: number }) {
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const timer = setTimeout(() => setWidth(value), 300)
    return () => clearTimeout(timer)
  }, [value])
  return (
    <div className="w-full h-2.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
      <div
        className="h-full rounded-full progress-bar-fill"
        style={{
          width: `${width}%`,
          background: 'linear-gradient(90deg, #22c55e, #4ade80)',
          boxShadow: '0 0 10px rgba(34,197,94,0.5)',
          transition: 'width 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      />
    </div>
  )
}

export default function ActivityPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="glass-card p-5 h-full"
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-5">
        <div className="w-6 h-6 flex items-center justify-center">
          <Activity size={16} className="text-[#4f8ef7]" style={{ filter: 'drop-shadow(0 0 4px rgba(79,142,247,0.6))' }} />
        </div>
        <h2 className="text-base font-semibold text-white">Activity</h2>
      </div>

      {/* Today's Progress */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-[#8892b0]">Today&apos;s Progress</span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl font-bold"
            style={{ color: '#22c55e', textShadow: '0 0 12px rgba(34,197,94,0.4)' }}
          >
            80%
          </motion.span>
        </div>
        <AnimatedProgressBar value={80} />
        <p className="text-xs text-[#8892b0] mt-2">Great job! Keep it up 🔥</p>
      </div>

      {/* Weekly dots */}
      <div className="flex justify-between items-end pt-1">
        {DAYS.map((day, i) => (
          <div key={day} className="flex flex-col items-center gap-2">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5 + i * 0.05, type: 'spring', stiffness: 300, damping: 20 }}
              className="w-3 h-3 rounded-full"
              style={{
                background: ACTIVITY[i]
                  ? i < 4
                    ? '#22c55e'
                    : '#eab308'
                  : 'rgba(255,255,255,0.1)',
                boxShadow: ACTIVITY[i]
                  ? i < 4
                    ? '0 0 8px rgba(34,197,94,0.6)'
                    : '0 0 8px rgba(234,179,8,0.6)'
                  : 'none',
              }}
            />
            <span className="text-[10px] text-[#8892b0]">{day}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
