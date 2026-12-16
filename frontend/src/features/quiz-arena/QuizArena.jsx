import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Heart, RotateCcw, Trophy, X, XCircle } from 'lucide-react';
import { CodeBlock } from '../../components/code/CodeBlock';
import { TactileButton } from '../../components/ui/TactileButton';
import { Pressable } from '../../components/ui/Pressable';
import { PageTransition, ShakeOnError, triggerConfetti } from '../../components/motion/MotionWrappers';
import { useGameStore } from '../../store/useGameStore';
import { submitLessonCompletion } from '../../services/api';

export function QuizArena({ lesson, onExit, onFinished }) {
  const challenges = lesson.challenges ?? [];
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [orderedTokens, setOrderedTokens] = useState([]);
  const [status, setStatus] = useState('IDLE'); // IDLE | CORRECT | WRONG
  const [shake, setShake] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [isDone, setIsDone] = useState(false);

  const { hearts, loseHeart, resetHearts, completeLessonLocal, applyServerProgress, queueCompletion } = useGameStore();
  const current = challenges[index];

  if (!current && !isDone) return null;

  const isOrderType = current?.type === 'ORDER_BLOCKS';

  const handleToggleToken = (token) => {
    if (status !== 'IDLE') return;
    setOrderedTokens((prev) =>
      prev.includes(token) ? prev.filter((t) => t !== token) : [...prev, token]
    );
  };

  const handleCheck = () => {
    let isCorrect = false;
    if (isOrderType) {
      const expected = current.correct_answer?.sequence ?? [];
      isCorrect =
        orderedTokens.length === expected.length &&
        orderedTokens.every((val, i) => val === expected[i]);
    } else {
      isCorrect = selected === current.correct_answer?.value;
    }

    if (isCorrect) {
      setStatus('CORRECT');
      setCorrectCount((c) => c + 1);
    } else {
      setStatus('WRONG');
      setShake(true);
      loseHeart();
      setTimeout(() => setShake(false), 400);
    }
  };

  const handleNext = async () => {
    if (index + 1 >= challenges.length) {
      const score = Math.round((correctCount / challenges.length) * 100);
      const comboBonus = Math.min(5, Math.max(0, correctCount - 1) * 2);
      const payload = {
        score,
        combo_bonus: comboBonus,
        correct_count: correctCount,
        hearts,
      };
      const serverProgress = await submitLessonCompletion(lesson.id, payload);
      if (serverProgress) {
        // Backend aktif: server adalah sumber kebenaran XP/streak/hearts.
        applyServerProgress(serverProgress);
      } else {
        // Mode offline: catat XP lokal dan antre submit untuk sinkron nanti.
        queueCompletion(lesson.id, payload);
        completeLessonLocal(lesson.id, lesson.xp_reward);
      }
      triggerConfetti();
      setIsDone(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setOrderedTokens([]);
    setStatus('IDLE');
  };

  if (hearts <= 0 && !isDone) {
    return (
      <PageTransition className="mx-auto max-w-lg rounded-3xl border border-rose-500/40 bg-slate-900/80 p-8 text-center space-y-5 shadow-2xl shadow-rose-950/40 backdrop-blur-md">
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <XCircle className="mx-auto h-14 w-14 text-rose-400 drop-shadow-[0_0_16px_rgba(244,63,94,0.45)]" />
        </motion.div>
        <h2 className="text-2xl font-extrabold text-white">Nyawa Habis!</h2>
        <p className="text-sm text-slate-400">
          Jangan menyerah — ulangi lagi materi ringkasnya dan coba kembali.
        </p>
        <div className="flex justify-center gap-3">
          <TactileButton
            variant="ghost"
            onClick={() => {
              resetHearts();
              onExit();
            }}
          >
            Kembali ke Jalur
          </TactileButton>
          <TactileButton
            onClick={() => {
              resetHearts();
              setIndex(0);
              setSelected(null);
              setOrderedTokens([]);
              setStatus('IDLE');
              setCorrectCount(0);
            }}
          >
            <RotateCcw className="h-4 w-4" /> Coba Lagi
          </TactileButton>
        </div>
      </PageTransition>
    );
  }

  if (isDone) {
    const accuracy = Math.round((correctCount / Math.max(1, challenges.length)) * 100);
    return (
      <PageTransition className="mx-auto max-w-lg rounded-3xl border border-emerald-500/40 bg-slate-900/80 p-8 text-center space-y-5 shadow-2xl shadow-emerald-950/40 backdrop-blur-md">
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, -4, 4, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <Trophy className="mx-auto h-16 w-16 text-amber-400 drop-shadow-[0_0_24px_rgba(251,191,36,0.45)]" />
        </motion.div>
        <h2 className="text-2xl font-extrabold text-white">Lesson Selesai!</h2>
        <p className="text-sm text-slate-300">
          Akurasi: <span className="font-bold text-emerald-400">{accuracy}%</span> · Kamu mendapatkan{' '}
          <span className="font-bold text-amber-400">+{lesson.xp_reward} XP</span>
        </p>
        <TactileButton onClick={onFinished} className="w-full">
          Lanjutkan
        </TactileButton>
      </PageTransition>
    );
  }

  const progressPct = ((index + (status !== 'IDLE' ? 1 : 0)) / challenges.length) * 100;
  const canCheck = isOrderType ? orderedTokens.length > 0 : selected !== null;

  return (
    <div className="mx-auto max-w-2xl space-y-6 pb-16">
      {/* Top Progress Bar */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onExit}
          aria-label="Keluar kuis"
          className="btn-tactile cursor-pointer rounded-xl bg-slate-900/70 p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="h-3.5 flex-1 overflow-hidden rounded-full bg-slate-800 ring-1 ring-inset ring-white/5">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-sky-500"
            initial={{ width: 0 }}
            animate={{ width: `${progressPct}%` }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          />
        </div>

        <span className="w-9 text-right text-xs font-black text-emerald-300">
          {Math.round(progressPct)}%
        </span>

        <div className="flex items-center gap-1.5 font-bold text-rose-400">
          <Heart className="h-5 w-5 fill-rose-500" />
          <motion.span
            key={hearts}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 20 }}
          >
            {hearts}
          </motion.span>
        </div>
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.2 }}
        >
          <ShakeOnError shake={shake} className="glass-card rounded-3xl p-6 space-y-5">
            <span className="inline-block rounded-lg bg-slate-800 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-300">
              {current.type.replace('_', ' ')}
            </span>

            <h2 className="text-lg font-bold text-white">{current.prompt}</h2>

            {current.code_snippet && <CodeBlock code={current.code_snippet} language="java" />}

            {isOrderType ? (
              <div className="space-y-4">
                <div className="min-h-14 rounded-2xl border-2 border-dashed border-slate-700 bg-slate-950/60 p-3 flex flex-wrap gap-2">
                  {orderedTokens.length === 0 ? (
                    <span className="text-xs text-slate-500">Klik blok di bawah untuk menyusun urutan...</span>
                  ) : (
                    orderedTokens.map((tok) => (
                      <Pressable
                        key={tok}
                        onClick={() => handleToggleToken(tok)}
                        className="cursor-pointer rounded-xl border-b-2 border-sky-700 bg-sky-500/20 px-3 py-1.5 font-mono text-xs font-bold text-sky-200 hover:bg-sky-500/30"
                      >
                        {tok}
                      </Pressable>
                    ))
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {current.options_json.map((tok) => {
                    const used = orderedTokens.includes(tok);
                    return (
                      <Pressable
                        key={tok}
                        disabled={used || status !== 'IDLE'}
                        onClick={() => handleToggleToken(tok)}
                        className={`rounded-xl border-b-2 px-3 py-2 font-mono text-xs font-bold ${
                          used
                            ? 'border-slate-800 bg-slate-800/40 text-slate-600 cursor-not-allowed'
                            : 'border-slate-950 bg-slate-800 text-slate-100 hover:bg-slate-700 cursor-pointer'
                        }`}
                      >
                        {tok}
                      </Pressable>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="grid gap-3">
                {current.options_json.map((option, optIdx) => {
                  const isSelected = selected === option;
                  return (
                    <Pressable
                      key={option}
                      disabled={status !== 'IDLE'}
                      onClick={() => setSelected(option)}
                      whileHover={status !== 'IDLE' ? undefined : { scale: 1.01 }}
                      className={`rounded-2xl border-2 p-4 text-left text-sm font-medium cursor-pointer ${
                        isSelected
                          ? 'border-sky-400 bg-sky-500/15 text-white shadow-lg shadow-sky-500/20'
                          : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700 hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-black ${
                            isSelected
                              ? 'bg-sky-400 text-slate-950 shadow-lg shadow-sky-500/40'
                              : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span className="font-mono">{option}</span>
                      </span>
                    </Pressable>
                  );
                })}
              </div>
            )}
          </ShakeOnError>
        </motion.div>
      </AnimatePresence>

      {/* Bottom Action / Feedback Banner */}
      {status === 'IDLE' ? (
        <div className="flex justify-end">
          <TactileButton disabled={!canCheck} onClick={handleCheck} className="w-full sm:w-auto">
            Periksa Jawaban
          </TactileButton>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
            status === 'CORRECT'
              ? 'border-emerald-500/40 bg-gradient-to-r from-emerald-500/20 via-teal-500/10 to-transparent text-emerald-200'
              : 'border-rose-500/40 bg-gradient-to-r from-rose-500/20 via-rose-500/10 to-transparent text-rose-200'
          }`}
        >
          <div className="flex items-start gap-3">
            {status === 'CORRECT' ? (
              <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-400" />
            ) : (
              <XCircle className="h-6 w-6 shrink-0 text-rose-400" />
            )}
            <div className="text-sm">
              <p className="font-bold">{status === 'CORRECT' ? 'Benar sekali!' : 'Kurang tepat'}</p>
              {current.explanation && <p className="text-xs opacity-90 mt-0.5">{current.explanation}</p>}
            </div>
          </div>

          <TactileButton variant={status === 'CORRECT' ? 'primary' : 'danger'} onClick={handleNext}>
            Lanjut
          </TactileButton>
        </motion.div>
      )}
    </div>
  );
}
