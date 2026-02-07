'use client';

import { useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MascotNoor from '@/components/ui/MascotNoor';
import Button from '@/components/ui/Button';

interface CompletionCelebrationProps {
  isVisible: boolean;
  onDismiss: () => void;
  name: string;
  streakCount: number;
}

export default function CompletionCelebration({
  isVisible,
  onDismiss,
  name,
  streakCount,
}: CompletionCelebrationProps) {
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  const fireConfetti = useCallback(async () => {
    if (typeof window === 'undefined') return;
    try {
      const confetti = (await import('canvas-confetti')).default;
      // First burst
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6C5CE7', '#00B894', '#FDCB6E', '#FF9F43', '#FF6B6B'],
      });
      // Second burst after delay
      timerRef.current = setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#6C5CE7', '#00B894', '#FDCB6E'],
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#FF9F43', '#FF6B6B', '#A29BFE'],
        });
      }, 300);
    } catch {
      // Confetti not critical
    }
  }, []);

  useEffect(() => {
    if (isVisible) {
      fireConfetti();
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isVisible, fireConfetti]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm"
          onClick={onDismiss}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Completion celebration"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="bg-white rounded-kid-xl p-8 mx-6 text-center shadow-kid-lg max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <MascotNoor expression="excited" size={100} />
            <h2 className="text-2xl font-heading font-bold text-text-primary mt-4">
              MashaAllah, {name}!
            </h2>
            <p className="text-lg text-text-secondary font-body mt-2">
              You completed everything today! <span aria-hidden="true">⭐</span>
            </p>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: 'spring' }}
              className="text-3xl my-4"
            >
              +1 Star earned! <span aria-hidden="true">🌟</span>
            </motion.div>
            {streakCount > 0 && (
              <p className="text-base text-streak-fire font-heading font-bold">
                <span aria-hidden="true">🔥</span> Keep going tomorrow for a {streakCount + 1} day streak!
              </p>
            )}
            <Button onClick={onDismiss} className="mt-6" size="lg" fullWidth>
              Alhamdulillah!
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
