import { useState } from 'react';
import { KeyRound, LogIn, ShieldCheck, UserPlus, Users } from 'lucide-react';
import { TactileButton } from '../../components/ui/TactileButton';
import { loginAccount, registerAccount } from '../../services/api';

const inputClass =
  'w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-emerald-400/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/30';

export function AuthScreen({ onAuthenticated, onGuest }) {
  const [tab, setTab] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const isLogin = tab === 'login';

  const submit = async (handler) => {
    setBusy(true);
    setError('');
    const user = await handler();
    setBusy(false);
    if (user) {
      onAuthenticated(user);
    } else {
      setError(
        isLogin
          ? 'Login gagal — pastikan email/password benar dan backend sedang aktif.'
          : 'Pendaftaran gagal — coba email lain atau pastikan backend aktif.'
      );
    }
  };

  return (
    <div className="glass-card mx-auto max-w-md rounded-3xl p-7">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400">
        <ShieldCheck className="h-4 w-4" /> Akun GOin
      </div>
      <h1 className="mt-1 text-2xl font-black tracking-tight text-white">
        Masuk <span className="text-gradient">atau Daftar</span>
      </h1>
      <p className="mt-1 text-sm text-slate-400">
        Dengan akun, XP dan streak tersimpan di server dan masuk leaderboard resmi.
      </p>

      <div className="mt-5 grid grid-cols-2 gap-2 rounded-2xl bg-slate-950/60 p-1">
        <button
          type="button"
          onClick={() => setTab('login')}
          className={`btn-tactile flex cursor-pointer items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-bold ${
            isLogin ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'
          }`}
        >
          <LogIn className="h-4 w-4" /> Masuk
        </button>
        <button
          type="button"
          onClick={() => setTab('register')}
          className={`btn-tactile flex cursor-pointer items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-bold ${
            !isLogin ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'
          }`}
        >
          <UserPlus className="h-4 w-4" /> Daftar
        </button>
      </div>

      <form
        className="mt-5 space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          submit(() =>
            isLogin ? loginAccount(email, password) : registerAccount(name, email, password)
          );
        }}
      >
        {!isLogin && (
          <input
            className={inputClass}
            placeholder="Nama lengkap"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            minLength={2}
          />
        )}
        <input
          className={inputClass}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          className={inputClass}
          type="password"
          placeholder="Password (minimal 8 karakter)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={8}
        />

        {error && (
          <p className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-300">
            {error}
          </p>
        )}

        <TactileButton type="submit" disabled={busy} className="w-full">
          <KeyRound className="h-4 w-4" /> {isLogin ? 'Masuk' : 'Buat Akun'}
        </TactileButton>
      </form>

      <button
        type="button"
        onClick={onGuest}
        className="btn-tactile mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-white/10 px-4 py-3 text-sm font-bold text-slate-300 hover:bg-slate-800/60 hover:text-white"
      >
        <Users className="h-4 w-4" /> Lanjut sebagai tamu (mode lokal)
      </button>
    </div>
  );
}
