'use client'

export function CourseSkeleton() {
  return (
    <div className="glass-card p-5 space-y-4">
      <div className="flex items-start justify-between">
        <div className="w-12 h-12 rounded-xl skeleton" />
        <div className="w-12 h-6 rounded-full skeleton" />
      </div>
      <div className="space-y-2">
        <div className="w-32 h-5 rounded skeleton" />
        <div className="w-44 h-4 rounded skeleton" />
      </div>
      <div className="space-y-2">
        <div className="w-full h-2 rounded-full skeleton" />
        <div className="w-24 h-4 rounded skeleton" />
      </div>
    </div>
  )
}

export function TaskSkeleton() {
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl skeleton">
      <div className="w-10 h-10 rounded-xl bg-white/5" />
      <div className="flex-1 space-y-2">
        <div className="w-40 h-4 rounded bg-white/5" />
        <div className="w-56 h-3 rounded bg-white/5" />
      </div>
      <div className="w-20 h-4 rounded bg-white/5" />
      <div className="w-20 h-8 rounded-lg bg-white/5" />
    </div>
  )
}

export function ActivitySkeleton() {
  return (
    <div className="flex items-start gap-3 p-2">
      <div className="w-9 h-9 rounded-full skeleton flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="w-32 h-4 rounded skeleton" />
        <div className="w-44 h-3 rounded skeleton" />
      </div>
      <div className="w-12 h-3 rounded skeleton" />
    </div>
  )
}
