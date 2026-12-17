import { useEffect, useState } from 'react';
import { Crown, Medal, Trophy, WifiOff } from 'lucide-react';
import { fetchLeaderboard } from '../../services/api';

const RANK_STYLES = [
  'bg-gradient-to-br from-amber-300 to-amber-600 text-slate-950',
  'bg-gradient-to-br from-slate-200 to-slate-400 text-slate-950',
  'bg-gradient-to-br from-orange-300 to-orange-600 text-slate-950',
];

export function Leaderboard() {
  const [entries, setEntries] = useState(null);

  useEffect(() => {
    let alive = true;
    fetchLeaderboard().then((data) => {
      if (alive) setEntries(data ?? []);
    });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="glass-card mx-auto max-w-xl rounded-3xl p-7">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
        <Crown className="h-4 w-4" /> Papan Peringkat
      </div>
      <h1 className="mt-1 text-2xl font-black tracking-tight text-white">Top Pembelajar</h1>
      <p className="mt-1 text-sm text-slate-400">
        Peringkat berdasarkan total XP yang tersimpan di server.
      </p>

      {entries === null ? (
        <div className="mt-6 flex flex-col items-center gap-3 rounded-2xl border border-white/5 bg-slate-950/60 p-6 text-center">
          <WifiOff className="h-8 w-8 text-slate-500" />
          <p className="text-sm font-semibold text-slate-400">
            Leaderboard butuh backend aktif — saat offline, progres tetap tersimpan lokal.
          </p>
        </div>
      ) : entries.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-white/5 bg-slate-950/60 p-6 text-center text-sm font-semibold text-slate-400">
          Belum ada pembelajar terdaftar. Selesaikan lesson pertamamu untuk muncul di sini.
        </div>
      ) : (
        <ol className="mt-6 space-y-2">
          {entries.map((entry, idx) => (
            <li
              key={entry.user_id}
              className={`flex items-center gap-4 rounded-2xl border p-3 ${
                idx === 0
                  ? 'border-amber-500/40 bg-amber-500/10'
                  : 'border-white/5 bg-slate-950/50'
              }`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-black ${
                  RANK_STYLES[idx] ?? 'bg-slate-800 text-slate-300'
                }`}
              >
                {entry.rank}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-white">{entry.name ?? 'Pembelajar'}</p>
                <p className="text-[11px] font-semibold text-slate-500">
                  Streak {entry.current_streak ?? 0} hari
                </p>
              </div>
              <span className="flex shrink-0 items-center gap-1 text-sm font-black text-sky-300">
                <Trophy className="h-4 w-4 fill-sky-400 text-sky-400" />
                {entry.total_xp} XP
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
