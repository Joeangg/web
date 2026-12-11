import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

export function PageTransition({ children, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ShakeOnError({ shake, children, className = '' }) {
  return (
    <motion.div
      animate={shake ? { x: [0, -8, 8, -6, 6, 0] } : { x: 0 }}
      transition={{ duration: 0.35 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function triggerConfetti() {
  confetti({
    particleCount: 70,
    spread: 65,
    origin: { y: 0.65 },
  });
}
