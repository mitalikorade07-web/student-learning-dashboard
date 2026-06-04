import { Suspense } from 'react'
import Sidebar from '@/components/layout/Sidebar'
import HeroBanner from '@/components/dashboard/HeroBanner'
import ActivityPanel from '@/components/dashboard/ActivityPanel'
import CourseCards from '@/components/dashboard/CourseCards'
import UpcomingTasks from '@/components/dashboard/UpcomingTasks'
import RecentActivity from '@/components/dashboard/RecentActivity'
import { CourseSkeleton, TaskSkeleton, ActivitySkeleton } from '@/components/ui/Skeletons'
import { getCourses, getTasks, getActivity } from '@/lib/supabase'
import { mockCourses, mockTasks, mockActivity } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  // Attempt parallel data fetching; fall back to mock data
  const [courses, tasks, activity] = await Promise.all([
    getCourses(),
    getTasks(),
    getActivity(),
  ])

  return (
    <div className="flex min-h-screen" style={{ background: '#050816' }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <main className="flex-1 ml-56 p-6 overflow-auto">
        {/* Background ambience */}
        <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
          <div className="absolute top-0 left-56 w-[600px] h-[400px] opacity-20"
            style={{ background: 'radial-gradient(ellipse, rgba(79,142,247,0.3) 0%, transparent 70%)' }} />
          <div className="absolute bottom-0 right-0 w-[500px] h-[400px] opacity-15"
            style={{ background: 'radial-gradient(ellipse, rgba(139,92,246,0.3) 0%, transparent 70%)' }} />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto space-y-5">
          {/* Top row: Hero + Activity */}
          <div className="grid gap-5" style={{ gridTemplateColumns: '1fr 280px' }}>
            <HeroBanner />
            <ActivityPanel />
          </div>

          {/* Course cards */}
          <Suspense fallback={
            <div className="grid grid-cols-3 gap-4">
              {[0,1,2].map(i => <CourseSkeleton key={i} />)}
            </div>
          }>
            <CourseCards courses={courses} />
          </Suspense>

          {/* Bottom row: Upcoming Tasks + Recent Activity */}
          <div className="grid gap-5" style={{ gridTemplateColumns: '1fr 280px' }}>
            <Suspense fallback={
              <div className="glass-card p-5 space-y-2">
                {[0,1,2].map(i => <TaskSkeleton key={i} />)}
              </div>
            }>
              <UpcomingTasks tasks={tasks} />
            </Suspense>

            <Suspense fallback={
              <div className="glass-card p-5 space-y-3">
                {[0,1,2,3,4].map(i => <ActivitySkeleton key={i} />)}
              </div>
            }>
              <RecentActivity items={activity} />
            </Suspense>
          </div>
        </div>
      </main>
    </div>
  )
}
