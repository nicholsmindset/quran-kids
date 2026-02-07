'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { hashPin, verifyPinHash } from '@/lib/crypto';
import MascotNoor from '@/components/ui/MascotNoor';

interface PinGateProps {
  onSuccess: () => void;
}

const MAX_ATTEMPTS = 5;
const LOCKOUT_KEY = 'pin-lockout';

function getLockoutState(): { attempts: number; lockedUntil: number } {
  try {
    const stored = localStorage.getItem(LOCKOUT_KEY);
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }
  return { attempts: 0, lockedUntil: 0 };
}

function saveLockoutState(attempts: number, lockedUntil: number) {
  try {
    localStorage.setItem(LOCKOUT_KEY, JSON.stringify({ attempts, lockedUntil }));
  } catch { /* ignore */ }
}

function clearLockoutState() {
  try {
    localStorage.removeItem(LOCKOUT_KEY);
  } catch { /* ignore */ }
}

/** Exponential backoff: 30s, 60s, 120s, 240s, 480s */
function getLockoutDuration(attempts: number): number {
  return 30000 * Math.pow(2, Math.max(0, Math.floor(attempts / MAX_ATTEMPTS) - 1));
}

export default function PinGate({ onSuccess }: PinGateProps) {
  const parentSettings = useAppStore((s) => s.parentSettings);
  const setPin = useAppStore((s) => s.setPin);

  const [pin, setPinValue] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [isSettingPin, setIsSettingPin] = useState(!parentSettings.isPinSet);
  const [isConfirming, setIsConfirming] = useState(false);
  const [error, setError] = useState('');
  const [attempts, setAttempts] = useState(() => getLockoutState().attempts);
  const [lockedUntil, setLockedUntil] = useState(() => getLockoutState().lockedUntil);
  const [remainingSeconds, setRemainingSeconds] = useState(0);

  const isLocked = Date.now() < lockedUntil;

  useEffect(() => {
    if (!isLocked) {
      setRemainingSeconds(0);
      return;
    }
    const timer = setInterval(() => {
      const remaining = Math.max(0, lockedUntil - Date.now());
      if (remaining <= 0) {
        setLockedUntil(0);
        setRemainingSeconds(0);
      } else {
        setRemainingSeconds(Math.ceil(remaining / 1000));
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [isLocked, lockedUntil]);

  const handleDigit = async (digit: string) => {
    if (isLocked) return;
    setError('');

    if (isSettingPin && isConfirming) {
      if (confirmPin.length < 4) {
        const newPin = confirmPin + digit;
        setConfirmPin(newPin);
        if (newPin.length === 4) {
          if (newPin === pin) {
            const hashed = await hashPin(newPin);
            setPin(hashed);
            clearLockoutState();
            onSuccess();
          } else {
            setError("PINs don't match. Try again.");
            setPinValue('');
            setConfirmPin('');
            setIsConfirming(false);
          }
        }
      }
    } else if (isSettingPin) {
      if (pin.length < 4) {
        const newPin = pin + digit;
        setPinValue(newPin);
        if (newPin.length === 4) {
          setIsConfirming(true);
        }
      }
    } else {
      if (pin.length < 4) {
        const newPin = pin + digit;
        setPinValue(newPin);
        if (newPin.length === 4) {
          const isValid = await verifyPinHash(newPin, parentSettings.pin);
          if (isValid) {
            clearLockoutState();
            onSuccess();
          } else {
            const newAttempts = attempts + 1;
            setAttempts(newAttempts);
            if (newAttempts >= MAX_ATTEMPTS) {
              const duration = getLockoutDuration(newAttempts);
              const until = Date.now() + duration;
              setLockedUntil(until);
              saveLockoutState(newAttempts, until);
              setError(`Too many attempts. Wait ${Math.ceil(duration / 1000)} seconds.`);
            } else {
              saveLockoutState(newAttempts, 0);
              setError(`Wrong PIN. ${MAX_ATTEMPTS - newAttempts} attempts remaining.`);
            }
            setPinValue('');
          }
        }
      }
    }
  };

  const handleDelete = () => {
    if (isSettingPin && isConfirming) {
      setConfirmPin(confirmPin.slice(0, -1));
    } else {
      setPinValue(pin.slice(0, -1));
    }
    setError('');
  };

  const currentPin = isSettingPin && isConfirming ? confirmPin : pin;
  const title = isSettingPin
    ? isConfirming
      ? 'Confirm your PIN'
      : 'Set a 4-digit PIN'
    : 'Enter PIN';
  const subtitle = isSettingPin
    ? 'This protects parent settings'
    : 'Enter your PIN to access parent area';

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
      <MascotNoor expression="happy" size={80} />
      <h2 className="text-xl font-heading font-bold text-text-primary mt-4">{title}</h2>
      <p className="text-sm text-text-secondary mb-6">{subtitle}</p>

      {/* PIN dots */}
      <div className="flex gap-4 mb-8" role="status" aria-label={`${currentPin.length} of 4 digits entered`}>
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            animate={{
              scale: currentPin.length === i ? [1, 1.2, 1] : 1,
              backgroundColor: i < currentPin.length ? '#6C5CE7' : '#E0E0E0',
            }}
            className="w-4 h-4 rounded-full"
            aria-hidden="true"
          />
        ))}
      </div>

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-danger text-sm font-heading font-semibold mb-4"
          role="alert"
        >
          {error}
        </motion.p>
      )}

      {isLocked && remainingSeconds > 0 && (
        <p className="text-sm text-text-secondary mb-4" aria-live="polite">
          Try again in {remainingSeconds}s
        </p>
      )}

      {/* Number pad */}
      <div className="grid grid-cols-3 gap-4 max-w-xs w-full" role="group" aria-label="PIN keypad">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'].map((key) => {
          if (key === '') return <div key="empty" />;
          return (
            <motion.button
              key={key}
              whileTap={{ scale: 0.9 }}
              onClick={() => key === 'del' ? handleDelete() : handleDigit(key)}
              disabled={isLocked}
              aria-label={key === 'del' ? 'Delete last digit' : `Digit ${key}`}
              className={`
                h-16 rounded-kid-lg font-heading font-bold text-xl
                ${key === 'del' ? 'text-text-secondary' : 'text-text-primary bg-white shadow-kid'}
                ${isLocked ? 'opacity-50' : 'active:bg-gray-50'}
              `}
            >
              {key === 'del' ? <span aria-hidden="true">⌫</span> : key}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
