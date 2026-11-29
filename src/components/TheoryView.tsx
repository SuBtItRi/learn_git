import type { TheoryBlock } from '../data/curriculum';
import { addressAs, type UserGender } from '../lib/gender';

export function TheoryView({
  blocks,
  gender,
}: {
  blocks: TheoryBlock[];
  gender?: UserGender | null;
}) {
  return (
    <div className="theory fade-up">
      {blocks.map((block, i) => {
        if (block.type === 'p') return <p key={i}>{addressAs(block.text, gender)}</p>;
        if (block.type === 'callout')
          return (
            <div className="callout" key={i}>
              {addressAs(block.text, gender)}
            </div>
          );
        if (block.type === 'list')
          return (
            <ul key={i}>
              {block.items.map((item) => (
                <li key={item}>{addressAs(item, gender)}</li>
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
    </div>
  );
}
