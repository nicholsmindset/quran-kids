'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import MascotNoor from '@/components/ui/MascotNoor';
import Button from '@/components/ui/Button';
import { motion } from 'framer-motion';
import { CheckSquare, Star, Award, BarChart3, Shield, Sparkles, Heart } from 'lucide-react';

export default function HomePage() {
  const router = useRouter();
  const profile = useAppStore((s) => s.profile);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => { setHydrated(true); }, []);
  useEffect(() => {
    if (hydrated && profile) router.replace('/today');
  }, [hydrated, profile, router]);

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <MascotNoor expression="happy" size={80} />
      </div>
    );
  }
  if (profile) return null;

  const features = [
    { icon: CheckSquare, text: 'Track Salah, Quran, Duas & Good Deeds', color: '#6C5CE7', bg: 'from-purple-100 to-indigo-50' },
    { icon: Star, text: 'Earn Stars & Build Streaks', color: '#FDCB6E', bg: 'from-amber-100 to-yellow-50' },
    { icon: Award, text: 'Collect Badges & Stickers', color: '#00B894', bg: 'from-emerald-100 to-teal-50' },
    { icon: BarChart3, text: 'Parent Dashboard with Insights', color: '#FF9F43', bg: 'from-orange-100 to-amber-50' },
    { icon: Shield, text: 'All Data Stays on Your Device', color: '#636E72', bg: 'from-gray-100 to-slate-50' },
  ];

  return (
    <div className="min-h-screen px-6 py-8 overflow-hidden">
      {/* Decorative floating elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }} className="absolute top-20 left-6 text-4xl opacity-20">🌙</motion.div>
        <motion.div animate={{ y: [0, -15, 0], rotate: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 1 }} className="absolute top-40 right-8 text-3xl opacity-15">⭐</motion.div>
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 2 }} className="absolute bottom-40 left-10 text-2xl opacity-10">🕌</motion.div>
      </div>

      {/* Hero */}
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-8 relative">
        <div className="animate-float">
          <MascotNoor expression="waving" size={140} className="mb-2" />
        </div>
        <h1 className="text-4xl font-heading font-black text-text-primary mb-3 leading-tight">
          Make Ibadah <span className="gradient-text">Fun</span> for
          <br />Your Kids! 🌟
        </h1>
        <p className="text-lg text-text-secondary font-body max-w-xs mx-auto leading-relaxed">
          The first Islamic habit tracker designed for children aged 5-12
        </p>
      </motion.div>

      {/* Features */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="space-y-3 mb-8 max-w-sm mx-auto">
        {features.map(({ icon: Icon, text, color, bg }, i) => (
          <motion.div
            key={text}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.1, type: 'spring', stiffness: 200 }}
            className={`flex items-center gap-4 bg-gradient-to-r ${bg} rounded-kid-xl p-4 shadow-kid border border-white/60`}
          >
            <div className="w-12 h-12 rounded-kid-lg flex items-center justify-center flex-shrink-0 shadow-sm" style={{ backgroundColor: `${color}20` }}>
              <Icon size={22} style={{ color }} strokeWidth={2.5} />
            </div>
            <span className="font-heading font-bold text-text-primary text-sm">{text}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Social proof */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="max-w-sm mx-auto mb-6">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="flex -space-x-2">
            {['🧒', '👧', '🧕', '👦'].map((emoji, i) => (
              <div key={i} className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm border-2 border-white">{emoji}</div>
            ))}
          </div>
          <span className="text-sm text-text-secondary font-body ml-1">Loved by Muslim families</span>
        </div>
        <div className="flex justify-center gap-1">
          {[1, 2, 3, 4, 5].map((s) => (<span key={s} className="text-accent text-lg">★</span>))}
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0 }} className="max-w-sm mx-auto">
        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-pill opacity-30 blur-lg" />
          <Button onClick={() => router.push('/onboarding')} size="lg" fullWidth className="relative">
            <Sparkles size={18} className="inline mr-2" />
            Start Free — No Account Needed
          </Button>
        </div>
        <p className="text-xs text-text-secondary text-center mt-4 font-body flex items-center justify-center gap-1">
          <Shield size={12} /> All data stays on your device. We collect nothing.
        </p>
      </motion.div>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="text-center text-xs text-text-secondary/50 mt-8 flex items-center justify-center gap-1">
        Built with <Heart size={10} className="text-danger fill-danger" /> for the Ummah
      </motion.p>
    </div>
  );
}
