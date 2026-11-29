import { teacherName, type TeacherTip } from '../data/teacherTips';

function MiraSvg() {
  return (
    <svg className="mira-svg" viewBox="0 0 160 160" aria-hidden="true">
      <defs>
        <linearGradient id="miraHair" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7a3b52" />
          <stop offset="100%" stopColor="#4a2d38" />
        </linearGradient>
        <linearGradient id="miraSkin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7d4c4" />
          <stop offset="100%" stopColor="#efc0ad" />
        </linearGradient>
        <linearGradient id="miraDress" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f3d5df" />
          <stop offset="100%" stopColor="#c45c7a" />
        </linearGradient>
      </defs>
      <circle cx="80" cy="80" r="74" fill="#fff8fa" opacity="0.55" />
      <ellipse cx="80" cy="138" rx="46" ry="14" fill="#e8b7c6" opacity="0.55" />
      <path
        d="M40 78c2-34 22-54 40-54s38 20 40 54c-10 6-24 10-40 10s-30-4-40-10z"
        fill="url(#miraHair)"
      />
      <path
        d="M34 86c6 28 20 40 46 40s40-12 46-40c-8 8-24 14-46 14s-38-6-46-14z"
        fill="url(#miraHair)"
      />
      <circle cx="80" cy="78" r="34" fill="url(#miraSkin)" />
      <ellipse cx="68" cy="80" rx="3.2" ry="3.6" fill="#4a2d38" />
      <ellipse cx="92" cy="80" rx="3.2" ry="3.6" fill="#4a2d38" />
      <path d="M68 78.5c2-3 5-3 7 0" fill="none" stroke="#4a2d38" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M85 78.5c2-3 5-3 7 0" fill="none" stroke="#4a2d38" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="62" cy="86" r="4" fill="#f0a0b0" opacity="0.55" />
      <circle cx="98" cy="86" r="4" fill="#f0a0b0" opacity="0.55" />
      <path d="M74 92c4 5 10 5 14 0" fill="none" stroke="#c45c7a" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M48 118c8-16 20-24 32-24s24 8 32 24v18H48v-18z"
        fill="url(#miraDress)"
      />
      <circle cx="80" cy="54" r="7" fill="#fff8fa" />
      <circle cx="80" cy="54" r="4.5" fill="#c45c7a" />
      <path d="M118 70c10 4 16 14 12 24" fill="none" stroke="#c45c7a" strokeWidth="3" strokeLinecap="round" />
      <circle cx="128" cy="98" r="7" fill="url(#miraSkin)" />
    </svg>
  );
}

export function TeacherMira({ tip }: { tip: TeacherTip }) {
  return (
    <aside className="tile teacher-card fade-up" aria-label={`Подсказка от ${teacherName}`}>
      <div className="teacher-layout">
        <div className="teacher-avatar-wrap">
          <MiraSvg />
          <span className="teacher-name">{teacherName}</span>
        </div>
        <div className="teacher-bubble">
          <p>{tip.text}</p>
        </div>
      </div>
    </aside>
  );
}
