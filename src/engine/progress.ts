/** Remembers where the learner is in each lesson. Storage can fail (private mode), so every call is guarded. */
const key = (lessonId: string) => `lesson-progress:${lessonId}`;

export interface Progress {
  step: number;
  done: boolean;
}

export function loadProgress(lessonId: string): Progress {
  try {
    const raw = localStorage.getItem(key(lessonId));
    if (raw) {
      const p = JSON.parse(raw) as Progress;
      if (typeof p.step === 'number') return { step: p.step, done: Boolean(p.done) };
    }
  } catch {
    /* ignore */
  }
  return { step: 0, done: false };
}

export function saveProgress(lessonId: string, progress: Progress) {
  try {
    localStorage.setItem(key(lessonId), JSON.stringify(progress));
  } catch {
    /* ignore */
  }
}
