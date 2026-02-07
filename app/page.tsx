'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { useHydration } from '@/lib/hooks';
import MascotNoor from '@/components/ui/MascotNoor';
import Button from '@/components/ui/Button';
import { motion } from 'framer-motion';
import { CheckSquare, Star, Award, BarChart3, Shield } from 'lucide-react';

export default function HomePage() {
  const router = useRouter();
  const profile = useAppStore((s) => s.profile);
  const hydrated = useHydration();

  useEffect(() => {
    if (hydrated && profile) {
      router.replace('/today');
    }
  }, [hydrated, profile, router]);

  // Show nothing while hydrating to avoid flash
  if (!hydrated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <MascotNoor expression="happy" size={80} />
      </div>
    );
  }

  // If profile exists, we're redirecting
  if (profile) return null;

  // Landing page for new users
  return (
    <div className="min-h-screen bg-background px-6 py-8">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <MascotNoor expression="waving" size={120} className="mb-4" />
        <h1 className="text-3xl font-heading font-bold text-text-primary mb-3">
          Make Ibadah Fun for Your Kids! <span aria-hidden="true">🌟</span>
        </h1>
        <p className="text-lg text-text-secondary font-body max-w-sm mx-auto">
          The first Islamic habit tracker designed for children aged 5-12
        </p>
      </motion.div>

      {/* Features */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="space-y-3 mb-8 max-w-sm mx-auto"
      >
        {[
          { icon: CheckSquare, text: 'Track Salah, Quran, Duas & Good Deeds', color: '#6C5CE7' },
          { icon: Star, text: 'Earn Stars & Build Streaks', color: '#FDCB6E' },
          { icon: Award, text: 'Collect Badges & Stickers', color: '#00B894' },
          { icon: BarChart3, text: 'Parent Dashboard with Insights', color: '#FF9F43' },
          { icon: Shield, text: 'All Data Stays on Your Device', color: '#636E72' },
        ].map(({ icon: Icon, text, color }, i) => (
          <motion.div
            key={text}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="flex items-center gap-3 bg-white rounded-kid-lg p-4 shadow-kid"
          >
            <div
              className="w-10 h-10 rounded-kid flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: `${color}15` }}
            >
              <Icon size={20} style={{ color }} aria-hidden="true" />
            </div>
            <span className="font-body text-text-primary text-sm">{text}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="max-w-sm mx-auto"
      >
        <Button
          onClick={() => router.push('/onboarding')}
          size="lg"
          fullWidth
        >
          Start Free — No Account Needed <span aria-hidden="true">🚀</span>
        </Button>
        <p className="text-xs text-text-secondary text-center mt-3 font-body">
          All data stays on your device. We collect nothing.
        </p>
      </motion.div>
    </div>
  );
}
