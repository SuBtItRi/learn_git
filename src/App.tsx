import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { BottomNav } from './components/BottomNav';
import { MiraPopup } from './components/MiraPopup';
import { useAuth } from './hooks/useAuth';
import { useProgress } from './hooks/useProgress';
import {
  loadReminderSettings,
  registerServiceWorker,
  scheduleReminder,
} from './lib/notifications';
import { Account } from './pages/Account';
import { Auth } from './pages/Auth';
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
  const auth = useAuth();
  const { progress, completeLesson, markPractice, markExamPractice, rememberLesson, reload } =
    useProgress(auth.user?.id ?? null);

  useEffect(() => {
    if (!auth.user) return;
    void registerServiceWorker().then(() => {
      scheduleReminder(loadReminderSettings());
    });
  }, [auth.user?.id]);

  if (!auth.user) {
    return (
      <div className="app-shell app-shell-auth">
        <Auth
          busy={auth.busy}
          error={auth.error}
          onClearError={() => auth.setError('')}
          onLogin={async (login, password) => {
            const ok = await auth.login(login, password);
            return ok;
          }}
          onRegister={async (login, password, displayName) => {
            const ok = await auth.register(login, password, displayName);
            return ok;
          }}
        />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home progress={progress} userName={auth.user.displayName} />} />
        <Route path="/path" element={<Path progress={progress} />} />
        <Route path="/reminders" element={<Reminders />} />
        <Route
          path="/account"
          element={
            <Account
              user={auth.user}
              progress={progress}
              onLogout={auth.logout}
              onRename={auth.rename}
              onImported={reload}
            />
          }
        />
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
      <MiraPopup
        key={auth.user.id}
        progress={progress}
        user={auth.user}
        onRename={auth.rename}
        onMetMira={auth.finishAcquaintance}
      />
      <BottomNav />
    </div>
  );
}
