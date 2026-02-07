'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';

interface ToastProps {
  message: string;
  isVisible: boolean;
  onHide: () => void;
  duration?: number;
  icon?: string;
}

export default function Toast({
  message,
  isVisible,
  onHide,
  duration = 3000,
  icon,
}: ToastProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onHide, duration);
      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, onHide]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-text-primary text-white px-6 py-3 rounded-pill shadow-kid-lg font-heading font-semibold text-sm flex items-center gap-2"
        >
          {icon && <span className="text-lg">{icon}</span>}
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
