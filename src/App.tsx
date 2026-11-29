import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { BottomNav } from './components/BottomNav';
import { MiraPopup } from './components/MiraPopup';
import { useProgress } from './hooks/useProgress';
import {
  loadReminderSettings,
  registerServiceWorker,
  scheduleReminder,
} from './lib/notifications';
import { Exam } from './pages/Exam';
import { Home } from './pages/Home';
import { Lesson } from './pages/Lesson';
import { Path } from './pages/Path';
import { Reminders } from './pages/Reminders';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const { progress, completeLesson, markPractice, markExamPractice, rememberLesson } =
    useProgress();

  useEffect(() => {
    void registerServiceWorker().then(() => {
      scheduleReminder(loadReminderSettings());
    });
  }, []);

  return (
    <div className="app-shell">
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home progress={progress} />} />
        <Route path="/path" element={<Path progress={progress} />} />
        <Route path="/reminders" element={<Reminders />} />
        <Route
          path="/lesson/:moduleId/:lessonId"
          element={
            <Lesson
              progress={progress}
              onOpen={rememberLesson}
              onComplete={completeLesson}
              onPractice={markPractice}
            />
          }
        />
        <Route
          path="/exam/:blockId"
          element={<Exam progress={progress} onExamPractice={markExamPractice} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <MiraPopup progress={progress} />
      <BottomNav />
    </div>
  );
}
