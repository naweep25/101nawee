
import React, { useState, useEffect } from 'react';
import { ViewType, Course, UserProfile, ExamRecord } from './types';
import Layout from './components/Layout';
import Home from './views/Home';
import AllCourses from './views/AllCourses';
import CourseDetail from './views/CourseDetail';
import Login from './views/Login';
import MyInfo from './views/MyInfo';
import Settings from './views/Settings';
import Onboarding from './views/Onboarding';
import Quiz from './views/Quiz';
import AdminConsole from './views/AdminConsole';
import { MOCK_COURSES, ACCOUNT_TABLE } from './constants';

interface ScoreEntry {
  userName: string;
  department: string;
  score: number;
  total: number;
  topic: string;
  date: string;
}

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<'admin' | 'user'>('user');
  const [activeView, setActiveView] = useState<ViewType>(ViewType.LOGIN);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  
  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem('ufriend-courses');
    return saved ? JSON.parse(saved) : MOCK_COURSES;
  });

  const [accounts, setAccounts] = useState(() => {
    const saved = localStorage.getItem('ufriend-accounts');
    if (saved) return JSON.parse(saved);
    return ACCOUNT_TABLE.map(u => ({ 
      ...u, 
      department: u.name === 'admin' ? 'IT' : 'Sales'
    }));
  });

  // เก็บประวัติการสอบของทุกคน
  const [globalScores, setGlobalScores] = useState<ScoreEntry[]>(() => {
    const saved = localStorage.getItem('ufriend-global-scores');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('ufriend-courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('ufriend-accounts', JSON.stringify(accounts));
  }, [accounts]);

  useEffect(() => {
    localStorage.setItem('ufriend-global-scores', JSON.stringify(globalScores));
  }, [globalScores]);

  const [userProfile, setUserProfile] = useState<UserProfile>({
    nickname: 'พนักงานใหม่',
    department: 'ส่วนงานปฏิบัติการ',
    avatar: 'https://picsum.photos/seed/user123/200/200',
    joinDate: '15 มีนาคม 2024',
    totalTime: '0 ชม. 0 นาที',
    examRecords: [],
    role: 'user'
  });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('dark-mode');
    return saved === 'true';
  });

  useEffect(() => {
    localStorage.setItem('dark-mode', String(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleLogin = (identifier: string, pass: string) => {
    const user = accounts.find((acc: any) => acc.name === identifier && acc.password === pass);
    if (user) {
      setIsAuthenticated(true);
      setUserRole(user.role);
      
      // ดึงประวัติการสอบของ user นี้มาใส่ใน profile
      const userExams = globalScores
        .filter(s => s.userName === user.name)
        .map(s => ({
          id: Math.random().toString(),
          title: s.topic,
          date: s.date,
          score: `${s.score}/${s.total}`
        }));

      setUserProfile(prev => ({ 
        ...prev, 
        nickname: user.name, 
        department: user.department || 'ทั่วไป',
        role: user.role,
        examRecords: userExams
      }));
      setActiveView(ViewType.HOME);
      return true;
    }
    return false;
  };

  const handleSaveScore = (topic: string, score: number, total: number) => {
    const newEntry: ScoreEntry = {
      userName: userProfile.nickname,
      department: userProfile.department,
      score,
      total,
      topic,
      date: new Date().toLocaleDateString('th-TH'),
    };

    setGlobalScores(prev => [newEntry, ...prev]);

    // อัปเดตประวัติใน Profile ปัจจุบันด้วย
    const newRecord: ExamRecord = {
      id: Date.now().toString(),
      title: topic,
      date: newEntry.date,
      score: `${score}/${total}`
    };

    setUserProfile(prev => ({
      ...prev,
      examRecords: [newRecord, ...prev.examRecords]
    }));
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveView(ViewType.LOGIN);
    setSelectedCourseId(null);
  };

  const handleUpdateUser = (updates: Partial<UserProfile>) => {
    setUserProfile(prev => ({ ...prev, ...updates }));
  };

  const handleDeleteCourse = (id: string, title: string) => {
    if (window.confirm(`คุณแน่ใจหรือไม่ว่าต้องการลบบทเรียน "${title}" ออกจากระบบ?`)) {
      setCourses(prev => prev.filter(c => c.id !== id));
      if (selectedCourseId === id) {
        setActiveView(ViewType.HOME);
        setSelectedCourseId(null);
      }
    }
  };

  const handleCourseClick = (course: Course) => {
    setCourses(prev => prev.map(c => {
      if (c.id === course.id) {
        return { ...c, isRead: true, views: (c.views || 0) + 1 };
      }
      return c;
    }));
    setSelectedCourseId(course.id);
    setActiveView(ViewType.COURSE_DETAIL);
  };

  const handleAddCourse = (newCourse: Course) => {
    setCourses(prev => [newCourse, ...prev]);
  };

  // คำนวณ Leaderboard จากข้อมูลจริง (Top 5 เรียงตามคะแนนดิบ)
  const leaderboardData = globalScores
    .slice()
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((s, idx) => ({
      rank: idx + 1,
      name: s.userName,
      department: s.department,
      score: s.score * 100, // แปลงเป็นแต้ม (เช่น ข้อละ 100)
      avatar: `https://ui-avatars.com/api/?name=${s.userName}&background=random`
    }));

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  const renderView = () => {
    const isAdmin = userRole === 'admin';

    switch (activeView) {
      case ViewType.HOME:
        return <Home courses={courses} onCourseClick={handleCourseClick} isAdmin={isAdmin} onDeleteCourse={handleDeleteCourse} />;
      case ViewType.ALL_COURSES:
        return <AllCourses courses={courses} onCourseClick={handleCourseClick} isAdmin={isAdmin} onDeleteCourse={handleDeleteCourse} />;
      case ViewType.ONBOARDING_SALES_EX:
        return <Onboarding positionName="Sales Ex" />;
      case ViewType.ONBOARDING_SALES:
        return <Onboarding positionName="Sales" />;
      case ViewType.MY_COURSES: 
        return <Onboarding positionName="พนักงานใหม่" />;
      case ViewType.COURSE_DETAIL:
        const currentCourse = courses.find(c => c.id === selectedCourseId);
        return currentCourse ? (
          <CourseDetail 
            course={currentCourse} 
            isAdmin={isAdmin} 
            onDeleteCourse={() => handleDeleteCourse(currentCourse.id, currentCourse.title)} 
          />
        ) : <Home courses={courses} onCourseClick={handleCourseClick} isAdmin={isAdmin} onDeleteCourse={handleDeleteCourse} />;
      case ViewType.QUIZ:
        return (
          <Quiz 
            leaderboard={leaderboardData} 
            onSaveScore={handleSaveScore} 
          />
        );
      case ViewType.MY_INFO:
        return <MyInfo user={userProfile} />;
      case ViewType.SETTINGS:
        return <Settings user={userProfile} onUpdateUser={handleUpdateUser} />;
      case ViewType.ADMIN_CONSOLE:
        return isAdmin ? (
          <AdminConsole 
            onAddCourse={handleAddCourse} 
            accounts={accounts} 
            setAccounts={setAccounts}
            courses={courses}
            setCourses={setCourses}
            globalScores={globalScores}
          />
        ) : <Home courses={courses} onCourseClick={handleCourseClick} isAdmin={isAdmin} onDeleteCourse={handleDeleteCourse} />;
      default:
        return <Home courses={courses} onCourseClick={handleCourseClick} isAdmin={isAdmin} onDeleteCourse={handleDeleteCourse} />;
    }
  };

  return (
    <Layout 
      activeView={activeView} 
      onViewChange={setActiveView} 
      isDarkMode={isDarkMode} 
      onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
      onLogout={handleLogout}
      userAvatar={userProfile.avatar}
      isAdmin={userRole === 'admin'}
    >
      {renderView()}
    </Layout>
  );
};

export default App;
