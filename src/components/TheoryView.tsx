import type { TheoryBlock } from '../data/curriculum';

export function TheoryView({ blocks }: { blocks: TheoryBlock[] }) {
  return (
    <div className="theory fade-up">
      {blocks.map((block, i) => {
        if (block.type === 'p') return <p key={i}>{block.text}</p>;
        if (block.type === 'callout')
          return (
            <div className="callout" key={i}>
              {block.text}
            </div>
          );
        if (block.type === 'list')
          return (
            <ul key={i}>
              {block.items.map((item) => (
                <li key={item}>{item}</li>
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
