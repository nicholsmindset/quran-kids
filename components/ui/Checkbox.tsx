'use client';

import { motion } from 'framer-motion';

interface CheckboxProps {
  checked: boolean;
  onChange: () => void;
  size?: number;
}

export default function Checkbox({ checked, onChange, size = 56 }: CheckboxProps) {
  return (
    <motion.button
      onClick={onChange}
      whileTap={{ scale: 0.9 }}
      className="flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-primary/50 rounded-kid"
      aria-label={checked ? 'Uncheck' : 'Check'}
      style={{ width: size, height: size }}
    >
      <motion.div
        animate={{
          backgroundColor: checked ? '#00B894' : '#F0F0F0',
          scale: checked ? [1, 1.2, 1] : 1,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
        className="w-full h-full rounded-kid flex items-center justify-center border-2"
        style={{
          borderColor: checked ? '#00B894' : '#DDD',
        }}
      >
        <svg
          width={size * 0.5}
          height={size * 0.5}
          viewBox="0 0 24 24"
          fill="none"
        >
          <motion.path
            d="M5 13l4 4L19 7"
            stroke="white"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: checked ? 1 : 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          />
        </svg>
      </motion.div>
    </motion.button>
  );
}
