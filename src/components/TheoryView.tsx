import type { TheoryBlock } from '../data/curriculum';
import { getCurrentUserId } from '../lib/storageKeys';
import {
  addressAs,
  loadStoredGender,
  resolveGender,
  type UserGender,
} from '../lib/gender';

export function TheoryView({
  blocks,
  gender,
}: {
  blocks: TheoryBlock[];
  gender?: UserGender | null;
}) {
  const g = resolveGender(gender, loadStoredGender(getCurrentUserId()));
  return (
    <div className="theory fade-up">
      {blocks.map((block, i) => {
        if (block.type === 'p') return <p key={i}>{addressAs(block.text, g)}</p>;
        if (block.type === 'callout')
          return (
            <div className="callout" key={i}>
              {addressAs(block.text, g)}
            </div>
          );
        if (block.type === 'list')
          return (
            <ul key={i}>
              {block.items.map((item) => (
                <li key={item}>{addressAs(item, g)}</li>
              ))}
            </ul>
          );
        return (
          <div key={i}>
            {block.label ? <div className="code-label">{block.label}</div> : null}
            <pre className="code-block">
              <code>{block.code}</code>
            </pre>
          </div>
        );
      })}
      <p className="theory-foot muted">
        {addressAs(
          'Практика в соседней вкладке — только по этой теме, не копия прошлого урока.',
          g,
        )}
      </p>
    </div>
  );
}
