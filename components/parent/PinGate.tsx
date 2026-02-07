'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import MascotNoor from '@/components/ui/MascotNoor';

interface PinGateProps {
  onSuccess: () => void;
}

export default function PinGate({ onSuccess }: PinGateProps) {
  const parentSettings = useAppStore((s) => s.parentSettings);
  const verifyPin = useAppStore((s) => s.verifyPin);
  const setPin = useAppStore((s) => s.setPin);

  const [pin, setPinValue] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [isSettingPin, setIsSettingPin] = useState(!parentSettings.isPinSet);
  const [isConfirming, setIsConfirming] = useState(false);
  const [error, setError] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [lockedUntil, setLockedUntil] = useState(0);

  const isLocked = Date.now() < lockedUntil;

  useEffect(() => {
    if (isLocked) {
      const timer = setInterval(() => {
        if (Date.now() >= lockedUntil) {
          setLockedUntil(0);
          setAttempts(0);
        }
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isLocked, lockedUntil]);

  const handleDigit = (digit: string) => {
    if (isLocked) return;
    setError('');

    if (isSettingPin && isConfirming) {
      if (confirmPin.length < 4) {
        const newPin = confirmPin + digit;
        setConfirmPin(newPin);
        if (newPin.length === 4) {
          if (newPin === pin) {
            setPin(newPin);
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
          if (verifyPin(newPin)) {
            onSuccess();
          } else {
            const newAttempts = attempts + 1;
            setAttempts(newAttempts);
            if (newAttempts >= 3) {
              setLockedUntil(Date.now() + 30000);
              setError('Too many attempts. Wait 30 seconds.');
            } else {
              setError('Wrong PIN. Try again.');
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
      <div className="flex gap-4 mb-8">
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            animate={{
              scale: currentPin.length === i ? [1, 1.2, 1] : 1,
              backgroundColor: i < currentPin.length ? '#6C5CE7' : '#E0E0E0',
            }}
            className="w-4 h-4 rounded-full"
          />
        ))}
      </div>

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-danger text-sm font-heading font-semibold mb-4"
        >
          {error}
        </motion.p>
      )}

      {/* Number pad */}
      <div className="grid grid-cols-3 gap-4 max-w-xs w-full">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'].map((key) => {
          if (key === '') return <div key="empty" />;
          return (
            <motion.button
              key={key}
              whileTap={{ scale: 0.9 }}
              onClick={() => key === 'del' ? handleDelete() : handleDigit(key)}
              disabled={isLocked}
              className={`
                h-16 rounded-kid-lg font-heading font-bold text-xl
                ${key === 'del' ? 'text-text-secondary' : 'text-text-primary bg-white shadow-kid'}
                ${isLocked ? 'opacity-50' : 'active:bg-gray-50'}
              `}
            >
              {key === 'del' ? '⌫' : key}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
