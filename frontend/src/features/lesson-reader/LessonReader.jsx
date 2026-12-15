import { ArrowLeft, BookOpen, Code2, ListChecks, Play, Zap } from 'lucide-react';
import { CodeBlock } from '../../components/code/CodeBlock';
import { TactileButton } from '../../components/ui/TactileButton';
import { PageTransition } from '../../components/motion/MotionWrappers';

export function LessonReader({ lesson, onBack, onStartQuiz }) {
  if (!lesson) return null;

  const challengeCount = lesson.challenges?.length ?? 0;

  return (
    <PageTransition className="mx-auto max-w-2xl space-y-6 pb-10">
      <button
        type="button"
        onClick={onBack}
        className="btn-tactile inline-flex cursor-pointer select-none items-center gap-2 rounded-xl px-2 py-1.5 text-sm font-semibold text-slate-400 hover:bg-slate-800/70 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" /> Kembali ke Jalur Belajar
      </button>

      <div className="glass-card relative overflow-hidden rounded-3xl p-6">
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-sky-500/15 blur-3xl"
        />
        <div className="relative space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/25 bg-sky-500/10 px-3 py-1 text-xs font-bold text-sky-300">
              <BookOpen className="h-3.5 w-3.5" /> Materi Ringkas
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-xs font-black text-amber-300">
              <Zap className="h-3.5 w-3.5 fill-amber-400" /> +{lesson.xp_reward} XP
            </span>
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-white">{lesson.title}</h1>

          <div className="whitespace-pre-line rounded-2xl border border-white/5 bg-slate-950/60 p-4 text-sm leading-relaxed text-slate-300">
            {lesson.summary_md}
          </div>

          {lesson.code_example && (
            <div className="space-y-2">
              <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
                <Code2 className="h-3.5 w-3.5 text-emerald-400" /> Contoh Kode
              </h3>
              <CodeBlock code={lesson.code_example} language="java" />
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500">
          <ListChecks className="h-4 w-4 text-emerald-400" />
          {challengeCount} soal latihan menanti di langkah berikutnya
        </div>
        <TactileButton onClick={onStartQuiz} className="w-full sm:w-auto">
          <Play className="h-4 w-4 fill-current" /> Mulai Latihan
        </TactileButton>
      </div>
    </PageTransition>
  );
}
