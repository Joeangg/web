import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Lenis from 'lenis';
import { Check, Lock, Play, Sparkles } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { Pressable } from '../../components/ui/Pressable';

export function SkillTree({ course, onSelectLesson }) {
  const listRef = useRef(null);
  const completedLessonIds = useGameStore((s) => s.completedLessonIds);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (!listRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.skill-node', {
        y: 18,
        opacity: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power2.out',
      });
    }, listRef);

    return () => ctx.revert();
  }, [course]);

  if (!course) return null;

  // Flatten lesson order to determine unlocked status
  const orderedIds = course.units.flatMap((u) => u.lessons.map((l) => l.id));

  const getStatus = (lessonId) => {
    if (completedLessonIds.includes(lessonId)) return 'COMPLETED';
    const idx = orderedIds.indexOf(lessonId);
    if (idx === 0) return 'UNLOCKED';
    const prevId = orderedIds[idx - 1];
    return completedLessonIds.includes(prevId) ? 'UNLOCKED' : 'LOCKED';
  };

  return (
    <div ref={listRef} className="mx-auto max-w-2xl space-y-8 pb-16">
      <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-950 p-6 shadow-xl shadow-slate-950/50">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400">
          <Sparkles className="h-4 w-4" /> Jalur Belajar
        </div>
        <h1 className="mt-1 text-2xl font-extrabold text-white">{course.title}</h1>
        <p className="mt-1 text-sm text-slate-400">{course.description}</p>
      </div>

      {course.units.map((unit) => (
        <section key={unit.id} className="space-y-4">
          <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 px-5 py-3">
            <h2 className="font-bold text-emerald-300">{unit.title}</h2>
          </div>

          <div className="flex flex-col items-center gap-5 py-2">
            {unit.lessons.map((lesson, idx) => {
              const status = getStatus(lesson.id);
              const offsetClass = idx % 2 === 0 ? '-ml-4 sm:-ml-6' : 'ml-4 sm:ml-6';
              const isLocked = status === 'LOCKED';
              const isCompleted = status === 'COMPLETED';

              return (
                <Pressable
                  key={lesson.id}
                  disabled={isLocked}
                  onClick={() => onSelectLesson(lesson.id)}
                  className={`skill-node group flex w-full max-w-sm items-center gap-4 rounded-2xl border-b-4 p-4 text-left cursor-pointer ${offsetClass} ${
                    isCompleted
                      ? 'border-emerald-700 bg-emerald-500/15 hover:bg-emerald-500/25'
                      : isLocked
                        ? 'border-slate-800 bg-slate-900/60 opacity-55 cursor-not-allowed'
                        : 'border-sky-600 bg-sky-500/20 hover:bg-sky-500/30 ring-2 ring-sky-400/40'
                  }`}
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-b-4 ${
                      isCompleted
                        ? 'border-emerald-700 bg-emerald-500 text-slate-950'
                        : isLocked
                          ? 'border-slate-800 bg-slate-800 text-slate-500'
                          : 'border-sky-700 bg-sky-500 text-slate-950'
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="h-6 w-6 stroke-[3]" />
                    ) : isLocked ? (
                      <Lock className="h-5 w-5" />
                    ) : (
                      <Play className="h-5 w-5 fill-current" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold text-white">{lesson.title}</p>
                    <p className="text-xs font-semibold text-slate-400">+{lesson.xp_reward} XP</p>
                  </div>
                </Pressable>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
