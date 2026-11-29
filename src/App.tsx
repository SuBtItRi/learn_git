import { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { BottomNav } from './components/BottomNav';
import { useProgress } from './hooks/useProgress';
import {
  loadReminderSettings,
  registerServiceWorker,
  scheduleReminder,
} from './lib/notifications';
import { Home } from './pages/Home';
import { Lesson } from './pages/Lesson';
import { Path } from './pages/Path';
import { Reminders } from './pages/Reminders';

export default function App() {
  const { progress, completeLesson, markPractice, rememberLesson } = useProgress();

  useEffect(() => {
    void registerServiceWorker().then(() => {
      scheduleReminder(loadReminderSettings());
    });
  }, []);

  return (
    <div className="app-shell">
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
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <BottomNav />
    </div>
  );
}
