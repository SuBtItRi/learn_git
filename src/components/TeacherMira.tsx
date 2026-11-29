import { teacherName } from '../data/teacherTips';
import { miraPortrait, type MiraEmotion } from '../lib/miraSession';

/** Compact inline tip card (optional). Main dialogue lives in MiraPopup. */
export function TeacherMira({
  text,
  emotion = 'happy',
}: {
  text: string;
  emotion?: MiraEmotion;
}) {
  return (
    <aside className="tile teacher-card fade-up" aria-label={`Подсказка от ${teacherName}`}>
      <div className="teacher-layout">
        <div className="teacher-avatar-wrap">
          <img src={miraPortrait(emotion)} alt="" className="mira-inline-img" style={{ background: 'transparent', objectFit: 'contain' }} />
          <span className="teacher-name">{teacherName}</span>
        </div>
        <div className="teacher-bubble">
          <p>{text}</p>
        </div>
      </div>
    </aside>
  );
}
