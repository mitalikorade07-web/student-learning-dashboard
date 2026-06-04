'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Home, BookOpen, BarChart2, Settings, GraduationCap, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const navItems = [
  { id: 'home', label: 'Home', icon: Home, href: '#' },
  { id: 'courses', label: 'Courses', icon: BookOpen, href: '#' },
  { id: 'activity', label: 'Activity', icon: BarChart2, href: '#' },
  { id: 'settings', label: 'Settings', icon: Settings, href: '#' },
]

export default function Sidebar() {
  const [active, setActive] = useState('home')
  const [profileOpen, setProfileOpen] = useState(false)

  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="fixed left-0 top-0 h-full w-56 flex flex-col z-20"
      style={{
        background: 'rgba(8,12,30,0.95)',
        backdropFilter: 'blur(24px)',
        borderRight: '1px solid rgba(99,102,241,0.12)',
      }}
    >
      {/* Logo */}
      <div className="px-5 pt-6 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #4f8ef7, #8b5cf6)', boxShadow: '0 0 16px rgba(79,142,247,0.4)' }}>
            <GraduationCap size={18} color="white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white leading-tight">Student</p>
            <p className="text-sm font-semibold text-white leading-tight">Dashboard</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = active === item.id
          return (
            <div key={item.id} className="relative">
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-xl"
                  style={{
                    background: 'linear-gradient(135deg, rgba(79,142,247,0.25), rgba(99,102,241,0.15))',
                    boxShadow: '0 0 12px rgba(79,142,247,0.2), inset 0 1px 0 rgba(255,255,255,0.06)',
                    border: '1px solid rgba(79,142,247,0.25)',
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <button
                onClick={() => setActive(item.id)}
                className={cn(
                  'relative w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200',
                  isActive ? 'text-white' : 'text-[#8892b0] hover:text-white'
                )}
              >
                <Icon
                  size={18}
                  className={isActive ? 'text-[#4f8ef7]' : 'text-[#8892b0]'}
                  style={isActive ? { filter: 'drop-shadow(0 0 6px rgba(79,142,247,0.6))' } : {}}
                />
                {item.label}
              </button>
            </div>
          )
        })}
      </nav>

      {/* User Profile */}
      <div className="px-3 pb-5">
        <div
          className="flex items-center gap-3 px-3 py-3 rounded-xl cursor-pointer transition-all"
          style={{ border: '1px solid rgba(99,102,241,0.12)' }}
          onClick={() => setProfileOpen(!profileOpen)}
        >
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #4f8ef7, #8b5cf6)', boxShadow: '0 0 10px rgba(79,142,247,0.3)' }}>
            M
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">Mitali</p>
            <p className="text-xs text-[#8892b0] truncate">mitali@example.com</p>
          </div>
          <motion.div animate={{ rotate: profileOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown size={14} className="text-[#8892b0]" />
          </motion.div>
        </div>
      </div>
    </motion.aside>
  )
}
