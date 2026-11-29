import { NavLink } from 'react-router-dom';

function IconHome() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z" />
    </svg>
  );
}

function IconPath() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 19c3-1 5-4 5-7s-1-5-3-7" />
      <path d="M12 4v16" />
      <path d="M19 5c-2 2-3 4-3 7s1 6 4 7" />
    </svg>
  );
}

function IconFeed() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 7h14" />
      <path d="M5 12h14" />
      <path d="M5 17h10" />
      <circle cx="18.5" cy="17" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconBell() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 9a6 6 0 1 1 12 0c0 3.5 1.5 5 2 6H4c.5-1 2-2.5 2-6Z" />
      <path d="M10 19a2 2 0 0 0 4 0" />
    </svg>
  );
}

function IconUser() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 19c1.5-3.5 4-5 7-5s5.5 1.5 7 5" />
    </svg>
  );
}

export function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Основная навигация">
      <NavLink to="/" end className="nav-brand">
        Кодшаг
      </NavLink>
      <div className="nav-links">
        <NavLink to="/" end className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
          <IconHome />
          Старт
        </NavLink>
        <NavLink to="/path" className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
          <IconPath />
          Путь
        </NavLink>
        <NavLink to="/feed" className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
          <IconFeed />
          Лента
        </NavLink>
        <NavLink
          to="/reminders"
          className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
        >
          <IconBell />
          Напоминания
        </NavLink>
        <NavLink to="/account" className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
          <IconUser />
          Аккаунт
        </NavLink>
      </div>
    </nav>
  );
}
