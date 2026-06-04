'use client'

import { motion } from 'framer-motion'
import { AlignLeft } from 'lucide-react'
import { BookIcon, CodeIcon, TypeScriptIcon } from '@/components/ui/Icons'
import { getDueDateColor } from '@/lib/utils'
import type { Task } from '@/types'

const ICON_BG: Record<Task['icon_type'], string> = {
  book: 'rgba(79,142,247,0.15)',
  code: 'rgba(34,197,94,0.15)',
  typescript: 'rgba(139,92,246,0.15)',
}
const ICON_COLOR: Record<Task['icon_type'], string> = {
  book: '#60a5fa',
  code: '#4ade80',
  typescript: '#a78bfa',
}
const ICON_BORDER: Record<Task['icon_type'], string> = {
  book: 'rgba(79,142,247,0.2)',
  code: 'rgba(34,197,94,0.2)',
  typescript: 'rgba(139,92,246,0.2)',
}

function TaskIcon({ type }: { type: Task['icon_type'] }) {
  return (
    <div
      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
      style={{ background: ICON_BG[type], border: `1px solid ${ICON_BORDER[type]}`, color: ICON_COLOR[type] }}
    >
      {type === 'book' && <BookIcon size={18} />}
      {type === 'code' && <CodeIcon size={18} />}
      {type === 'typescript' && (
        <span className="text-xs font-bold">TS</span>
      )}
    </div>
  )
}

function TaskRow({ task, index }: { task: Task; index: number }) {
  const dueColor = getDueDateColor(task.due_in_days)
  const isStarted = task.status === 'in_progress'
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5 + index * 0.08, type: 'spring', stiffness: 300, damping: 20 }}
      className="flex items-center gap-4 p-3 rounded-xl transition-all"
      style={{
        borderLeft: `3px solid ${ICON_COLOR[task.icon_type]}`,
        background: 'rgba(255,255,255,0.02)',
      }}
      whileHover={{ background: 'rgba(255,255,255,0.04)' }}
    >
      <TaskIcon type={task.icon_type} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white truncate">{task.title}</p>
        <p className="text-xs text-[#8892b0] truncate">{task.description}</p>
      </div>
      <span className={`text-xs font-medium whitespace-nowrap ${dueColor}`}>
        Due in {task.due_in_days} days
      </span>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="px-4 py-1.5 rounded-lg text-xs font-semibold text-white whitespace-nowrap"
        style={{
          background: isStarted
            ? 'linear-gradient(135deg, rgba(79,142,247,0.3), rgba(99,102,241,0.2))'
            : 'rgba(255,255,255,0.05)',
          border: isStarted
            ? '1px solid rgba(79,142,247,0.4)'
            : '1px solid rgba(255,255,255,0.1)',
        }}
      >
        {isStarted ? 'Continue' : 'Start'}
      </motion.button>
    </motion.div>
  )
}

export default function UpcomingTasks({ tasks }: { tasks: Task[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
      className="glass-card p-5"
    >
      <div className="flex items-center gap-2 mb-4">
        <AlignLeft size={16} className="text-[#4f8ef7]" />
        <h2 className="text-base font-semibold text-white">Upcoming Tasks</h2>
      </div>
      <div className="space-y-2">
        {tasks.map((task, i) => (
          <TaskRow key={task.id} task={task} index={i} />
        ))}
      </div>
    </motion.div>
  )
}
