// types/index.ts

export interface Course {
  id: string;
  title: string;
  description: string;
  progress: number;
  lessons_left: number;
  icon_type: 'react' | 'nextjs' | 'typescript';
  accent_color: 'blue' | 'green' | 'purple';
  created_at: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  due_in_days: number;
  status: 'not_started' | 'in_progress' | 'completed';
  icon_type: 'book' | 'code' | 'typescript';
  created_at: string;
}

export interface ActivityItem {
  id: string;
  type: 'lesson' | 'quiz' | 'progress' | 'badge' | 'streak';
  title: string;
  subtitle: string;
  hours_ago: number;
  created_at: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar_url?: string;
  learning_streak: number;
  today_progress: number;
  weekly_activity: boolean[];
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  href: string;
}
