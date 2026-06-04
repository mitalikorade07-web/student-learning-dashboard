// lib/utils.ts
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatTimeAgo(hoursAgo: number): string {
  if (hoursAgo < 1) return 'Just now'
  if (hoursAgo < 24) return `${hoursAgo}h ago`
  const days = Math.floor(hoursAgo / 24)
  return `${days}d ago`
}

export function getDueDateColor(daysLeft: number): string {
  if (daysLeft <= 3) return 'text-rose-400'
  if (daysLeft <= 5) return 'text-emerald-400'
  return 'text-violet-400'
}
