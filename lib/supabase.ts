// lib/supabase.ts
import { createClient } from '@supabase/supabase-js'
import type { Course, Task, ActivityItem, UserProfile } from '@/types'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// ─── Mock Data (used as fallback when Supabase is not configured) ─────────────

export const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Advanced React',
    description: 'Build powerful web applications',
    progress: 75,
    lessons_left: 18,
    icon_type: 'react',
    accent_color: 'blue',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Next.js Mastery',
    description: 'Full-stack React frameworks',
    progress: 50,
    lessons_left: 25,
    icon_type: 'nextjs',
    accent_color: 'green',
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'TypeScript',
    description: 'Type-safe JavaScript development',
    progress: 80,
    lessons_left: 12,
    icon_type: 'typescript',
    accent_color: 'purple',
    created_at: new Date().toISOString(),
  },
]

export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Complete React Project',
    description: 'Build a real-world project using React',
    due_in_days: 3,
    status: 'in_progress',
    icon_type: 'book',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Next.js API Routes',
    description: 'Learn and implement API routes',
    due_in_days: 5,
    status: 'not_started',
    icon_type: 'code',
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'TypeScript Advanced Types',
    description: 'Master advanced TypeScript concepts',
    due_in_days: 7,
    status: 'not_started',
    icon_type: 'typescript',
    created_at: new Date().toISOString(),
  },
]

export const mockActivity: ActivityItem[] = [
  {
    id: '1',
    type: 'lesson',
    title: 'Completed Lesson',
    subtitle: 'React Hooks Deep Dive',
    hours_ago: 2,
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    type: 'quiz',
    title: 'Quiz Completed',
    subtitle: 'Next.js Fundamentals Quiz',
    hours_ago: 5,
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    type: 'progress',
    title: 'Course Progress',
    subtitle: 'Advanced React is now 75%',
    hours_ago: 24,
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    type: 'badge',
    title: 'New Badge Earned',
    subtitle: 'Consistent Learner',
    hours_ago: 48,
    created_at: new Date().toISOString(),
  },
  {
    id: '5',
    type: 'streak',
    title: 'Streak Extended',
    subtitle: '12 days in a row!',
    hours_ago: 48,
    created_at: new Date().toISOString(),
  },
]

export const mockUser: UserProfile = {
  id: '1',
  name: 'Mitali',
  email: 'mitali@example.com',
  learning_streak: 12,
  today_progress: 80,
  weekly_activity: [true, true, true, true, true, false, false],
}

// ─── Data Fetching Functions ──────────────────────────────────────────────────

export async function getCourses(): Promise<Course[]> {
  try {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: true })
    if (error || !data?.length) return mockCourses
    return data
  } catch {
    return mockCourses
  }
}

export async function getTasks(): Promise<Task[]> {
  try {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('due_in_days', { ascending: true })
    if (error || !data?.length) return mockTasks
    return data
  } catch {
    return mockTasks
  }
}

export async function getActivity(): Promise<ActivityItem[]> {
  try {
    const { data, error } = await supabase
      .from('activity')
      .select('*')
      .order('hours_ago', { ascending: true })
    if (error || !data?.length) return mockActivity
    return data
  } catch {
    return mockActivity
  }
}

export async function getUserProfile(): Promise<UserProfile> {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .single()
    if (error || !data) return mockUser
    return data
  } catch {
    return mockUser
  }
}
