import { motion } from 'framer-motion';

const VARIANTS = {
  primary: 'bg-emerald-500 hover:bg-emerald-400 border-emerald-700 text-slate-950',
  secondary: 'bg-sky-500 hover:bg-sky-400 border-sky-700 text-slate-950',
  danger: 'bg-rose-500 hover:bg-rose-400 border-rose-700 text-white',
  ghost: 'bg-slate-800 hover:bg-slate-700 border-slate-950 text-slate-100',
};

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
      whileTap={disabled ? undefined : { y: 3 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl border-b-4 px-5 py-3 font-bold tracking-wide transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
}
