import { Fragment, type ReactNode } from 'react';
import { useT, type T } from '../i18n';

/** Renders `**bold**` and `` `math` `` inside one line of text. */
function inline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);
  return parts.map((part, i) => {
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('`')) return <span key={i} className="math">{part.slice(1, -1)}</span>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

/** Lesson text: paragraphs split on blank lines, with light inline markup. */
export function Rich({ text: source, inline: isInline = false }: { text: T; inline?: boolean }) {
  const { t } = useT();
  const text = t(source);
  if (isInline) return <>{inline(text)}</>;
  return (
    <>
      {text
        .trim()
        .split(/\n\s*\n/)
        .map((p, i) => (
          <p key={i}>{inline(p.replace(/\s*\n\s*/g, ' '))}</p>
        ))}
    </>
  );
}
