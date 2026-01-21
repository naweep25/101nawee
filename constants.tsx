
import { Course } from './types';

export const ACCOUNT_TABLE = [
  { name: 'nawee', password: 'test', role: 'admin' as const }
];

export const MOCK_COURSES: Course[] = [
  {
    id: '1',
    title: 'เทคนิคการขายขั้นเทพสำหรับ Sales Ex',
    description: 'เรียนรู้วิธีการเข้าหาลูกค้า การวิเคราะห์ความต้องการ และการปิดการขายอย่างมีประสิทธิภาพในยุคดิจิทัล',
    instructor: 'คุณนาวี เทนเนอร์เนอร์ 1',
    thumbnail: 'https://images.unsplash.com/photo-1552581234-26160f608093?q=80&w=800&auto=format&fit=crop',
    category: 'Sales',
    isRead: false,
    updatedAt: '12 มิ.ย. 2024',
    duration: '4 ชั่วโมง',
    views: 0,
    lessons: [
      { id: '1-1', title: 'การสร้างความประทับใจแรกพบ', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', duration: '15:00', isCompleted: false },
      { id: '1-2', title: 'การตอบข้อโต้แย้งลูกค้า', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', duration: '25:00', isCompleted: false },
    ]
  },
  {
    id: '2',
    title: 'ความรู้ผลิตภัณฑ์ iPhone และ iPad',
    description: 'เจาะลึกฟีเจอร์เด่นของ iPhone รุ่นล่าสุด และการทำงานร่วมกันของอุปกรณ์ต่างๆ ในระบบ Apple',
    instructor: 'คุณนิ้งค์ เทรนเนอร์',
    thumbnail: 'https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=800&auto=format&fit=crop',
    category: 'Product Knowledge',
    isRead: false,
    updatedAt: '10 มิ.ย. 2024',
    duration: '2.5 ชั่วโมง',
    views: 0,
    lessons: [
      { id: '2-1', title: 'สรุปจุดเด่น iPhone 15 Series', videoUrl: 'https://www.w3schools.com/html/movie.mp4', duration: '20:00', isCompleted: false },
    ]
  },
];
