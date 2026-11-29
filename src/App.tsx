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
import { VerifyEmail } from './pages/VerifyEmail';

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
    useProgress(auth.user?.emailVerified ? auth.user.id : null);

  useEffect(() => {
    if (!auth.user?.emailVerified) return;
    void registerServiceWorker().then(() => {
      scheduleReminder(loadReminderSettings());
    });
  }, [auth.user?.id, auth.user?.emailVerified]);

  if (!auth.ready) {
    return (
      <div className="app-shell app-shell-auth">
        <div className="auth-screen">
          <div className="auth-card tile">
            <p className="brand-mark">Кодшаг</p>
            <p className="muted">Загрузка…</p>
          </div>
        </div>
      </div>
    );
  }

  if (!auth.user) {
    return (
      <div className="app-shell app-shell-auth">
        <Auth
          busy={auth.busy}
          error={auth.error}
          info={auth.info}
          configured={auth.configured}
          onClearError={() => {
            auth.setError('');
            auth.setInfo('');
          }}
          onLogin={auth.login}
          onRegister={auth.register}
        />
      </div>
    );
  }

  if (!auth.user.emailVerified) {
    return (
      <div className="app-shell app-shell-auth">
        <VerifyEmail
          email={auth.user.email}
          busy={auth.busy}
          error={auth.error}
          info={auth.info}
          onResend={auth.resendVerify}
          onCheck={auth.checkVerified}
          onLogout={() => void auth.logout()}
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
              onLogout={() => void auth.logout()}
              onRename={auth.rename}
              onSetGender={auth.setGender}
              onImported={reload}
            />
          }
        />
        <Route
          path="/lesson/:moduleId/:lessonId"
          element={
            <Lesson
              progress={progress}
              gender={auth.user.gender}
              onOpen={rememberLesson}
              onComplete={completeLesson}
              onPractice={markPractice}
            />
          }
        />
        <Route
          path="/exam/:blockId"
          element={
            <Exam
              progress={progress}
              gender={auth.user.gender}
              onExamPractice={markExamPractice}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <MiraPopup
        key={auth.user.id}
        progress={progress}
        user={auth.user}
        onRename={auth.rename}
        onSetGender={auth.setGender}
        onMetMira={auth.finishAcquaintance}
      />
      <BottomNav />
    </div>
  );
}
