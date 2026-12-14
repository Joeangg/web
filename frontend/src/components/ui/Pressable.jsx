import { motion } from 'framer-motion';

/**
 * Wrapper tombol generik dengan efek tekan (press feedback):
 * - Hover: tombol terangkat sedikit
 * - Tap/press: tombol mengecil & turun seperti tombol fisik
 * Dapat dipakai untuk opsi kuis, node skill tree, dan aksi kecil lainnya.
 */
export function Pressable({
  children,
  disabled = false,
  className = '',
  onClick,
  type = 'button',
  ...rest
}) {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? undefined : { scale: 1.03, y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.94, y: 2 }}
      transition={{ type: 'spring', stiffness: 500, damping: 25 }}
      className={className}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
