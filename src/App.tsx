import { useEffect, useState } from 'react';
import { LessonPlayer } from './engine/LessonPlayer';
import { loadProgress } from './engine/progress';
import { BalanceScale } from './widgets/balance/BalanceScale';
import { lessons } from './lessons';

/** Very small hash router: `#/lesson/<id>` opens a lesson, anything else is home. */
function useRoute() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return hash;
}

export function App() {
  const hash = useRoute();
  const match = hash.match(/^#\/lesson\/([\w-]+)/);
  const lesson = match ? lessons.find((l) => l.id === match[1]) : undefined;

  if (lesson) return <LessonPlayer lesson={lesson} onExit={() => (window.location.hash = '')} />;

  return (
    <main className="home">
      <header className="home-header">
        <p className="eyebrow">Learn by doing</p>
        <h1>Lessons</h1>
      </header>
      <ul className="lesson-list">
        {lessons.map((l) => {
          const p = loadProgress(l.id);
          const label = p.done ? 'Play again' : p.step > 0 ? 'Continue' : 'Start';
          return (
            <li key={l.id}>
              <a className="lesson-card" href={`#/lesson/${l.id}`}>
                <div className="lesson-card-art" aria-hidden>
                  <BalanceScale scale={{ left: { boxes: 1, blocks: 2 }, right: { boxes: 0, blocks: 5 } }} x={3} />
                </div>
                <div className="lesson-card-text">
                  <h2>{l.title}</h2>
                  <p>{l.subtitle}</p>
                  <p className="meta">
                    {l.minutes} min · {l.steps.length} steps{p.done ? ' · Completed' : ''}
                  </p>
                  <span className="btn btn-primary">{label}</span>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
