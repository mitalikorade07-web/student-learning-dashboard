'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'

function GraduationCapIllustration() {
  return (
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute right-8 top-1/2 -translate-y-1/2"
      style={{ filter: 'drop-shadow(0 0 30px rgba(139,92,246,0.5))' }}
    >
      <svg width="160" height="140" viewBox="0 0 160 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Stack of books */}
        <rect x="20" y="95" width="110" height="18" rx="4" fill="#06b6d4" opacity="0.9" />
        <rect x="15" y="112" width="120" height="18" rx="4" fill="#8b5cf6" opacity="0.9" />
        <rect x="10" y="125" width="130" height="12" rx="4" fill="#4f8ef7" opacity="0.7" />
        {/* Book spines glow */}
        <rect x="20" y="95" width="110" height="18" rx="4" fill="url(#bookGlow1)" />
        {/* Cap board */}
        <rect x="22" y="52" width="106" height="12" rx="3" fill="#1a1a4e" stroke="rgba(139,92,246,0.4)" strokeWidth="1" />
        <rect x="22" y="52" width="106" height="12" rx="3" fill="url(#capSheen)" />
        {/* Cap top */}
        <path d="M75 20 L80 15 L85 20 L130 45 L80 58 L30 45 Z" fill="#0f0f30" stroke="rgba(79,142,247,0.5)" strokeWidth="1" />
        <path d="M75 20 L80 15 L85 20 L130 45 L80 58 L30 45 Z" fill="url(#capTop)" />
        {/* Tassel cord */}
        <line x1="130" y1="48" x2="130" y2="75" stroke="#f59e0b" strokeWidth="2" />
        <rect x="124" y="72" width="12" height="16" rx="2" fill="#f59e0b" opacity="0.9" />
        {/* Glow effects */}
        <ellipse cx="80" cy="130" rx="50" ry="6" fill="rgba(79,142,247,0.15)" />
        <defs>
          <linearGradient id="bookGlow1" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(6,182,212,0.3)" />
            <stop offset="100%" stopColor="rgba(6,182,212,0)" />
          </linearGradient>
          <linearGradient id="capSheen" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(79,142,247,0.1)" />
            <stop offset="50%" stopColor="rgba(139,92,246,0.2)" />
            <stop offset="100%" stopColor="rgba(79,142,247,0.1)" />
          </linearGradient>
          <linearGradient id="capTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(79,142,247,0.15)" />
            <stop offset="100%" stopColor="rgba(139,92,246,0.1)" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  )
}

const particles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 5) % 80}%`,
  size: 3,
  duration: 8,
  delay: i * 0.2,
  dx: 10,
}))

export default function HeroBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="relative overflow-hidden rounded-2xl"
      style={{
        background: 'linear-gradient(135deg, #1a1a6e 0%, #3b1fa8 35%, #6d28d9 65%, #7c3aed 100%)',
        minHeight: '192px',
        border: '1px solid rgba(139,92,246,0.25)',
        boxShadow: '0 8px 40px rgba(109,40,217,0.3), inset 0 1px 0 rgba(255,255,255,0.08)',
      }}
    >
      {/* Mesh gradient overlay */}
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse at 30% 50%, rgba(79,142,247,0.2) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(168,85,247,0.25) 0%, transparent 50%)',
      }} />

      {/* Floating particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="hero-particle"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            background: p.id % 3 === 0 ? 'rgba(79,142,247,0.7)' : p.id % 3 === 1 ? 'rgba(139,92,246,0.7)' : 'rgba(6,182,212,0.7)',
            '--duration': `${p.duration}s`,
            '--delay': `${p.delay}s`,
            borderRadius: '50%',
            boxShadow: '0 0 6px currentColor',
          } as React.CSSProperties}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 p-8">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-bold text-white mb-2"
        >
          Welcome back, Mitali 👋
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-[#c4b5fd] text-base mb-8"
        >
          Keep learning, keep growing! You&apos;re doing great.
        </motion.p>

        {/* Streak badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, type: 'spring', stiffness: 300, damping: 20 }}
          className="inline-flex items-center gap-3 px-4 py-3 rounded-xl"
          style={{
            background: 'rgba(0,0,0,0.3)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          <span className="text-2xl">🔥</span>
          <div>
            <p className="text-xs text-[#c4b5fd] font-medium">Learning Streak</p>
            <p className="text-white font-bold text-lg leading-tight">12 Days</p>
          </div>
        </motion.div>
      </div>

      {/* Graduation cap */}
      <GraduationCapIllustration />
    </motion.div>
  )
}
