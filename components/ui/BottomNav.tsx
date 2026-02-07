'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckSquare, Calendar, Trophy, Users } from 'lucide-react';

const tabs = [
  { href: '/today', icon: CheckSquare, label: 'Today', color: '#6C5CE7' },
  { href: '/calendar', icon: Calendar, label: 'Calendar', color: '#00B894' },
  { href: '/rewards', icon: Trophy, label: 'Rewards', color: '#FDCB6E' },
  { href: '/parent', icon: Users, label: 'Parent', color: '#FF9F43' },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 safe-area-bottom">
      <div className="bg-white/90 backdrop-blur-lg border-t border-white/60 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-2">
          {tabs.map(({ href, icon: Icon, label, color }) => {
            const isActive = pathname.startsWith(href);
            return (
              <Link key={href} href={href} className="flex-1 flex justify-center">
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  className={`
                    flex flex-col items-center justify-center gap-0.5 px-3 py-1.5 rounded-kid-lg transition-all
                    ${isActive ? 'bg-gradient-to-b from-primary/10 to-primary/5' : ''}
                  `}
                >
                  <motion.div animate={{ y: isActive ? -2 : 0 }}>
                    <Icon
                      size={22}
                      strokeWidth={isActive ? 2.5 : 1.8}
                      style={{ color: isActive ? color : '#9CA3AF' }}
                    />
                  </motion.div>
                  <motion.span
                    animate={{ opacity: isActive ? 1 : 0.5 }}
                    className="text-[10px] font-heading font-bold"
                    style={{ color: isActive ? color : '#9CA3AF' }}
                  >
                    {label}
                  </motion.span>
                  {isActive && (
                    <motion.div
                      layoutId="navDot"
                      className="w-1 h-1 rounded-full mt-0.5"
                      style={{ backgroundColor: color }}
                    />
                  )}
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
