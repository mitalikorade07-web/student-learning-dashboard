'use client'

import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ReactIcon, NextJsIcon, TypeScriptIcon } from '@/components/ui/Icons'
import type { Course } from '@/types'

const ACCENT_COLORS = {
  blue: {
    progress: 'linear-gradient(90deg, #4f8ef7, #60a5fa)',
    glow: 'rgba(79,142,247,0.3)',
    badge: 'rgba(79,142,247,0.15)',
    badgeText: '#60a5fa',
    border: 'rgba(79,142,247,0.2)',
    iconBg: 'rgba(79,142,247,0.1)',
  },
  green: {
    progress: 'linear-gradient(90deg, #22c55e, #4ade80)',
    glow: 'rgba(34,197,94,0.3)',
    badge: 'rgba(34,197,94,0.15)',
    badgeText: '#4ade80',
    border: 'rgba(34,197,94,0.2)',
    iconBg: 'rgba(34,197,94,0.08)',
  },
  purple: {
    progress: 'linear-gradient(90deg, #8b5cf6, #a78bfa)',
    glow: 'rgba(139,92,246,0.3)',
    badge: 'rgba(139,92,246,0.15)',
    badgeText: '#a78bfa',
    border: 'rgba(139,92,246,0.2)',
    iconBg: 'rgba(139,92,246,0.1)',
  },
}

function ProgressBar({ value, accent }: { value: number; accent: keyof typeof ACCENT_COLORS }) {
  const [width, setWidth] = useState(0)
  const colors = ACCENT_COLORS[accent]
  useEffect(() => {
    const t = setTimeout(() => setWidth(value), 500)
    return () => clearTimeout(t)
  }, [value])
  return (
    <div className="space-y-1.5">
      <div className="w-full h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <div
          className="h-full rounded-full progress-bar-fill"
          style={{
            width: `${width}%`,
            background: colors.progress,
            boxShadow: `0 0 8px ${colors.glow}`,
            transition: 'width 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        />
      </div>
      <div className="flex justify-end">
        <span className="text-xs font-medium" style={{ color: colors.badgeText }}>{value}%</span>
      </div>
    </div>
  )
}

function CourseIcon({ type, accent }: { type: Course['icon_type']; accent: keyof typeof ACCENT_COLORS }) {
  const colors = ACCENT_COLORS[accent]
  return (
    <div
      className="w-14 h-14 rounded-2xl flex items-center justify-center"
      style={{
        background: colors.iconBg,
        border: `1px solid ${colors.border}`,
        boxShadow: `0 0 16px ${colors.glow}`,
      }}
    >
      {type === 'react' && <ReactIcon size={36} />}
      {type === 'nextjs' && <NextJsIcon size={36} />}
      {type === 'typescript' && <TypeScriptIcon size={36} />}
    </div>
  )
}

function CourseCard({ course, index }: { course: Course; index: number }) {
  const colors = ACCENT_COLORS[course.accent_color]
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 + index * 0.08, type: 'spring', stiffness: 300, damping: 20 }}
      whileHover={{ scale: 1.025, y: -2 }}
      className="glass-card p-5 cursor-pointer relative overflow-hidden"
      style={{ border: `1px solid ${colors.border}` }}
    >
      {/* Subtle top glow */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${colors.badgeText}40, transparent)` }} />

      <div className="flex items-start justify-between mb-4">
        <CourseIcon type={course.icon_type} accent={course.accent_color} />
        <div
          className="px-2.5 py-1 rounded-full text-xs font-bold"
          style={{ background: colors.badge, color: colors.badgeText }}
        >
          {course.progress}%
        </div>
      </div>

      <h3 className="text-base font-semibold text-white mb-1">{course.title}</h3>
      <p className="text-xs text-[#8892b0] mb-4">{course.description}</p>

      <ProgressBar value={course.progress} accent={course.accent_color} />

      <div className="flex items-center gap-1.5 mt-3">
        <Clock size={12} className="text-[#8892b0]" />
        <span className="text-xs text-[#8892b0]">{course.lessons_left} Lessons Left</span>
      </div>
    </motion.div>
  )
}

export default function CourseCards({ courses }: { courses: Course[] }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {courses.map((course, i) => (
        <CourseCard key={course.id} course={course} index={i} />
      ))}
    </div>
  )
}
