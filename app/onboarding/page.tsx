'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { generateId } from '@/lib/utils';
import { AVATAR_OPTIONS } from '@/lib/constants';
import MascotNoor from '@/components/ui/MascotNoor';
import Button from '@/components/ui/Button';

const steps = ['welcome', 'name', 'avatar', 'age', 'ready'] as const;

export default function OnboardingPage() {
  const router = useRouter();
  const setProfile = useAppStore((s) => s.setProfile);

  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState('🌟');
  const [age, setAge] = useState(7);

  const currentStep = steps[step];

  const handleComplete = () => {
    setProfile({
      id: generateId(),
      name: name.trim(),
      avatar,
      age,
      createdAt: new Date().toISOString(),
    });
    router.push('/today');
  };

  const next = () => setStep(s => Math.min(s + 1, steps.length - 1));
  const prev = () => setStep(s => Math.max(s - 1, 0));

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="w-full max-w-md text-center"
        >
          {/* Step 1: Welcome */}
          {currentStep === 'welcome' && (
            <div className="space-y-6">
              <MascotNoor expression="waving" size={140} />
              <h1 className="text-3xl font-heading font-bold text-text-primary">
                Assalamu Alaikum! 👋
              </h1>
              <p className="text-lg text-text-secondary font-body">
                I&apos;m Noor, and I&apos;ll help you track your daily ibadah!
              </p>
              <Button onClick={next} size="lg" fullWidth>
                Let&apos;s Start! →
              </Button>
            </div>
          )}

          {/* Step 2: Name */}
          {currentStep === 'name' && (
            <div className="space-y-6">
              <MascotNoor expression="happy" size={100} />
              <h2 className="text-2xl font-heading font-bold text-text-primary">
                What&apos;s your name?
              </h2>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Type your name..."
                autoFocus
                className="w-full px-6 py-4 rounded-pill border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none text-center text-xl font-heading"
                maxLength={30}
              />
              {name.trim() && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-text-secondary font-body"
                >
                  MashaAllah, what a beautiful name! ✨
                </motion.p>
              )}
              <div className="flex gap-3">
                <Button onClick={prev} variant="ghost" className="flex-1">
                  ← Back
                </Button>
                <Button
                  onClick={next}
                  disabled={!name.trim()}
                  className="flex-1"
                >
                  Continue →
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Avatar */}
          {currentStep === 'avatar' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-heading font-bold text-text-primary">
                Pick your avatar!
              </h2>
              <div className="grid grid-cols-4 gap-3 max-w-xs mx-auto" role="radiogroup" aria-label="Avatar selection">
                {AVATAR_OPTIONS.map((emoji) => (
                  <motion.button
                    key={emoji}
                    onClick={() => setAvatar(emoji)}
                    whileTap={{ scale: 0.9 }}
                    role="radio"
                    aria-checked={avatar === emoji}
                    aria-label={`Avatar ${emoji}`}
                    animate={{
                      scale: avatar === emoji ? 1.2 : 1,
                      backgroundColor: avatar === emoji ? 'rgba(108, 92, 231, 0.1)' : 'rgba(0, 0, 0, 0)',
                    }}
                    className={`aspect-square rounded-kid-lg flex items-center justify-center text-4xl transition-all ${
                      avatar === emoji ? 'ring-2 ring-primary bg-primary/10' : 'ring-2 ring-transparent'
                    }`}
                  >
                    {emoji}
                  </motion.button>
                ))}
              </div>
              <div className="flex gap-3">
                <Button onClick={prev} variant="ghost" className="flex-1">
                  ← Back
                </Button>
                <Button onClick={next} className="flex-1">
                  Continue →
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Age */}
          {currentStep === 'age' && (
            <div className="space-y-6">
              <MascotNoor expression="happy" size={80} />
              <h2 className="text-2xl font-heading font-bold text-text-primary">
                How old are you?
              </h2>
              <div className="flex items-center justify-center gap-6" role="group" aria-label="Age selector">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setAge(a => Math.max(3, a - 1))}
                  aria-label="Decrease age"
                  className="w-16 h-16 rounded-full bg-primary/10 text-primary text-2xl font-bold flex items-center justify-center"
                >
                  −
                </motion.button>
                <motion.span
                  key={age}
                  initial={{ scale: 1.3 }}
                  animate={{ scale: 1 }}
                  className="text-6xl font-heading font-bold text-primary"
                  aria-live="polite"
                  aria-label={`Age: ${age}`}
                >
                  {age}
                </motion.span>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setAge(a => Math.min(15, a + 1))}
                  aria-label="Increase age"
                  className="w-16 h-16 rounded-full bg-primary/10 text-primary text-2xl font-bold flex items-center justify-center"
                >
                  +
                </motion.button>
              </div>
              <div className="flex gap-3">
                <Button onClick={prev} variant="ghost" className="flex-1">
                  ← Back
                </Button>
                <Button onClick={next} className="flex-1">
                  Continue →
                </Button>
              </div>
            </div>
          )}

          {/* Step 5: Ready */}
          {currentStep === 'ready' && (
            <div className="space-y-6">
              <MascotNoor expression="excited" size={140} />
              <h2 className="text-2xl font-heading font-bold text-text-primary">
                All set, {name}!
              </h2>
              <p className="text-lg text-text-secondary font-body">
                Let&apos;s start your ibadah journey! 🌟
              </p>
              <Button onClick={handleComplete} size="lg" fullWidth>
                Go to My Checklist →
              </Button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Step indicator */}
      <div className="flex gap-2 mt-8" role="group" aria-label={`Step ${step + 1} of ${steps.length}`}>
        {steps.map((_, i) => (
          <div
            key={i}
            role="presentation"
            aria-current={i === step ? 'step' : undefined}
            className={`w-2 h-2 rounded-full transition-colors ${
              i === step ? 'bg-primary' : i < step ? 'bg-secondary' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
