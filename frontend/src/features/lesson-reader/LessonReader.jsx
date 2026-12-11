import { ArrowLeft, BookOpen, Play } from 'lucide-react';
import { CodeBlock } from '../../components/code/CodeBlock';
import { TactileButton } from '../../components/ui/TactileButton';
import { PageTransition } from '../../components/motion/MotionWrappers';

export function LessonReader({ lesson, onBack, onStartQuiz }) {
  if (!lesson) return null;

  return (
    <PageTransition className="mx-auto max-w-2xl space-y-6 pb-16">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" /> Kembali ke Jalur Belajar
      </button>

      <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 space-y-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full bg-sky-500/15 px-3 py-1 text-xs font-bold text-sky-300">
            <BookOpen className="h-3.5 w-3.5" /> Materi Ringkas
          </span>
          <span className="text-xs font-bold text-amber-400">+{lesson.xp_reward} XP</span>
        </div>

        <h1 className="text-2xl font-extrabold text-white">{lesson.title}</h1>

        <div className="whitespace-pre-line text-sm leading-relaxed text-slate-300">
          {lesson.summary_md}
        </div>

        {lesson.code_example && (
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Contoh Kode (Ala W3Schools)
            </h3>
            <CodeBlock code={lesson.code_example} language="markup" allowPreview />
          </div>
        )}
      </div>

      <div className="flex justify-end">
        <TactileButton onClick={onStartQuiz} className="w-full sm:w-auto">
          <Play className="h-4 w-4 fill-current" /> Mulai Latihan ({lesson.challenges?.length ?? 0} Soal)
        </TactileButton>
      </div>
    </PageTransition>
  );
}
