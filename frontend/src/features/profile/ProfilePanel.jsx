import { Flame, Heart, Trophy, Zap } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';

export function ProfilePanel({ courses, user }) {
  const totalXp = useGameStore((s) => s.totalXp);
  const currentStreak = useGameStore((s) => s.currentStreak);
  const hearts = useGameStore((s) => s.hearts);
  const completedLessonIds = useGameStore((s) => s.completedLessonIds);

  const list = courses ?? [];
  const totalLessons = list.reduce(
    (sum, c) => sum + (c.units?.reduce((a, u) => a + (u.lessons?.length ?? 0), 0) ?? 0),
    0
  );

  return (
    <div className="glass-card mx-auto max-w-xl rounded-3xl p-7">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400">
        <Trophy className="h-4 w-4" /> Profil Pembelajar
      </div>
      <h1 className="mt-1 text-2xl font-black tracking-tight text-white">
        {user?.name ?? 'Mode Tamu (lokal)'}
      </h1>
      <p className="mt-1 text-sm text-slate-400">
        {user
          ? 'Progres tersimpan di server untuk akun ini.'
          : 'Masuk dengan akun agar progres ikut tersinkron ke server dan leaderboard.'}
      </p>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-white/5 bg-slate-950/50 p-3 text-center">
          <p className="flex items-center justify-center gap-1 text-lg font-black text-sky-300">
            <Zap className="h-4 w-4 fill-sky-400" /> {totalXp}
          </p>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Total XP</p>
        </div>
        <div className="rounded-2xl border border-white/5 bg-slate-950/50 p-3 text-center">
          <p className="flex items-center justify-center gap-1 text-lg font-black text-amber-300">
            <Flame className="h-4 w-4 fill-amber-400" /> {currentStreak}
          </p>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Streak</p>
        </div>
        <div className="rounded-2xl border border-white/5 bg-slate-950/50 p-3 text-center">
          <p className="flex items-center justify-center gap-1 text-lg font-black text-rose-300">
            <Heart className="h-4 w-4 fill-rose-500" /> {hearts}
          </p>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Hearts</p>
        </div>
        <div className="rounded-2xl border border-white/5 bg-slate-950/50 p-3 text-center">
          <p className="text-lg font-black text-emerald-300">
            {completedLessonIds.length}
            {totalLessons > 0 ? <span className="text-slate-500">/{totalLessons}</span> : null}
          </p>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Lesson Selesai
          </p>
        </div>
      </div>

      <p className="mt-4 text-[11px] font-medium text-slate-500">
        Hearts pulih +1 setiap 10 menit sampai penuh.
      </p>
    </div>
  );
}
