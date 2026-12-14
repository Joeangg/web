import { motion } from 'framer-motion';

const VARIANTS = {
  primary:
    'bg-gradient-to-b from-emerald-400 to-emerald-600 border-emerald-800 text-slate-950 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-400/40 hover:from-emerald-300 hover:to-emerald-500',
  secondary:
    'bg-gradient-to-b from-sky-400 to-sky-600 border-sky-800 text-slate-950 shadow-lg shadow-sky-500/25 hover:from-sky-300 hover:to-sky-500',
  danger:
    'bg-gradient-to-b from-rose-400 to-rose-600 border-rose-800 text-white shadow-lg shadow-rose-500/25 hover:from-rose-300 hover:to-rose-500',
  ghost:
    'bg-slate-800 hover:bg-slate-700 border-slate-950 text-slate-100 hover:text-white',
};

/**
 * Tombol utama dengan efek "tactile" ala aplikasi gamifikasi:
 * hover mengangkat tombol, saat ditekan tombol tenggelam (translate + scale)
 * dan bayangan memudar sehingga terasa seperti tombol fisik.
 */
export function TactileButton({
  children,
  variant = 'primary',
  disabled = false,
  className = '',
  onClick,
  type = 'button',
}) {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? undefined : { scale: 1.03, y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.95, y: 3 }}
      transition={{ type: 'spring', stiffness: 500, damping: 26 }}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl border-b-4 px-5 py-3 font-bold tracking-wide transition-all cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-emerald-500/25 ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
}
