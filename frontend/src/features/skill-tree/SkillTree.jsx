import { motion } from 'framer-motion';
import { Check, Flame, Lock, Play, Sparkles, Trophy } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { Pressable } from '../../components/ui/Pressable';

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const nodeVariants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

export function SkillTree({ course, onSelectLesson }) {
  const completedLessonIds = useGameStore((s) => s.completedLessonIds);

  if (!course) {
    return (
      <div className="glass-card mx-auto max-w-2xl rounded-3xl p-8 text-center text-sm font-semibold text-slate-400">
        Memuat jalur materi...
      </div>
    );
  }

  const orderedLessons = course.units.flatMap((u) => u.lessons);
  const orderedIds = orderedLessons.map((l) => l.id);
  const completedCount = orderedLessons.filter((l) =>
    completedLessonIds.includes(l.id)
  ).length;
  const totalXpAvailable = orderedLessons.reduce((sum, l) => sum + (l.xp_reward ?? 0), 0);
  const courseProgress = orderedLessons.length
    ? Math.round((completedCount / orderedLessons.length) * 100)
    : 0;

  const getStatus = (lessonId) => {
    if (completedLessonIds.includes(lessonId)) return 'COMPLETED';
    const idx = orderedIds.indexOf(lessonId);
    if (idx === 0) return 'UNLOCKED';
    const prevId = orderedIds[idx - 1];
    return completedLessonIds.includes(prevId) ? 'UNLOCKED' : 'LOCKED';
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="mx-auto max-w-2xl space-y-8 pb-10"
    >
      {/* Ringkasan kursus */}
      <div className="glass-card relative overflow-hidden rounded-3xl p-6">
        <div
          aria-hidden="true"
          className="absolute -left-16 -top-16 h-44 w-44 rounded-full bg-sky-500/15 blur-3xl"
        />
        <div className="relative">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400">
            <Sparkles className="h-4 w-4" /> Jalur Belajar
          </div>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-white">
            {course.title}
          </h1>
          <p className="mt-1 text-sm leading-relaxed text-slate-400">{course.description}</p>

          <div className="mt-5 grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-white/5 bg-slate-950/50 p-3 text-center">
              <p className="text-lg font-black text-white">{orderedLessons.length}</p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Lesson</p>
            </div>
            <div className="rounded-2xl border border-white/5 bg-slate-950/50 p-3 text-center">
              <p className="flex items-center justify-center gap-1 text-lg font-black text-emerald-400">
                <Trophy className="h-4 w-4 fill-emerald-400" /> {completedCount}
              </p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Selesai</p>
            </div>
            <div className="rounded-2xl border border-white/5 bg-slate-950/50 p-3 text-center">
              <p className="flex items-center justify-center gap-1 text-lg font-black text-sky-400">
                <Flame className="h-4 w-4 fill-sky-400" /> {courseProgress}%
              </p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Progres
              </p>
            </div>
          </div>

          <div className="mt-4">
            <div className="mb-1 flex justify-between text-[11px] font-bold text-slate-500">
              <span>Perjalanan materi</span>
              <span className="text-slate-400">Total XP tersedia: {totalXpAvailable}</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-slate-800 ring-1 ring-inset ring-white/5">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-sky-500"
                initial={{ width: 0 }}
                animate={{ width: `${courseProgress}%` }}
                transition={{ type: 'spring', stiffness: 160, damping: 22 }}
              />
            </div>
          </div>
        </div>
      </div>

      {course.units.map((unit) => {
        const unitDone = unit.lessons.filter((l) => completedLessonIds.includes(l.id)).length;
        return (
          <section key={unit.id} className="space-y-4">
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-5 py-3">
              <h2 className="font-bold text-emerald-300">{unit.title}</h2>
              <span className="shrink-0 text-[11px] font-bold text-emerald-400/80">
                {unitDone}/{unit.lessons.length}
              </span>
            </div>

            <div className="relative flex flex-col items-center gap-5 py-2">
              <span
                aria-hidden="true"
                className="absolute inset-y-4 left-1/2 hidden w-px -translate-x-1/2 border-l-2 border-dashed border-slate-800 sm:block"
              />
              {unit.lessons.map((lesson, idx) => {
                const status = getStatus(lesson.id);
                const offsetClass = idx % 2 === 0 ? '-ml-4 sm:-ml-6' : 'ml-4 sm:ml-6';
                const isLocked = status === 'LOCKED';
                const isCompleted = status === 'COMPLETED';

                return (
                  <Pressable
                    key={lesson.id}
                    variants={nodeVariants}
                    disabled={isLocked}
                    onClick={() => onSelectLesson(lesson.id)}
                    className={`skill-node group relative z-10 flex w-full max-w-sm items-center gap-4 rounded-2xl bg-slate-900/80 p-4 text-left shadow-lg shadow-slate-950/40 ring-1 backdrop-blur-md transition-colors ${offsetClass} ${
                      isCompleted
                        ? 'ring-emerald-400/40 hover:bg-emerald-500/10'
                        : isLocked
                          ? 'cursor-not-allowed ring-white/5 opacity-60'
                          : 'ring-sky-400/40 hover:bg-sky-500/10'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-1 rounded-b-2xl bg-gradient-to-r ${
                        isCompleted ? 'from-emerald-400 to-teal-500' : isLocked ? 'from-slate-700 to-slate-800' : 'from-sky-400 to-violet-500'
                      }`}
                    />
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-slate-950 shadow-lg ${
                        isCompleted
                          ? 'bg-gradient-to-br from-emerald-400 to-teal-600'
                          : isLocked
                            ? 'bg-slate-800 text-slate-500'
                            : 'bg-gradient-to-br from-sky-400 to-violet-600'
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
                      <p className="text-xs font-semibold text-slate-400">
                        +{lesson.xp_reward} XP
                      </p>
                    </div>
                    <span className="shrink-0 rounded-lg bg-slate-950/60 px-2 py-1 text-[10px] font-black text-slate-500">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </Pressable>
                );
              })}
            </div>
          </section>
        );
      })}
    </motion.div>
  );
}
