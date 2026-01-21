
export interface Lesson {
  id: string;
  title: string;
  videoUrl: string;
  duration: string;
  isCompleted: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  thumbnail: string;
  category: string;
  isRead: boolean;
  updatedAt: string;
  duration: string;
  lessons: Lesson[];
  fullDetails?: string; 
  type?: 'Sales' | 'Sales Ex' | 'General';
  views?: number;
}

export interface ExamRecord {
  id: string;
  title: string;
  date: string;
  score: string;
}

export interface UserAccount {
  name: string;
  password: string;
  department: string;
  role: 'admin' | 'user';
}

export interface UserProfile {
  nickname: string;
  department: string;
  avatar: string;
  joinDate: string;
  totalTime: string;
  examRecords: ExamRecord[];
  role?: 'admin' | 'user';
}

export interface ScoreEntry {
  userName: string;
  department: string;
  score: number;
  total: number;
  topic: string;
  date: string;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  department: string;
  score: number;
  avatar: string;
}

export interface LessonDetail {
  title: string;
  icon: string;
  videoUrl: string;
  slidesUrl: string;
}

export enum ViewType {
  LOGIN = 'login',
  HOME = 'home',
  ALL_COURSES = 'all-courses',
  MY_COURSES = 'my-courses', 
  ONBOARDING_SALES_EX = 'onboarding-sales-ex',
  ONBOARDING_SALES = 'onboarding-sales',
  COURSE_DETAIL = 'course-detail',
  MY_INFO = 'my-info',
  SETTINGS = 'settings',
  QUIZ = 'quiz',
  ADMIN_CONSOLE = 'admin-console' 
}
