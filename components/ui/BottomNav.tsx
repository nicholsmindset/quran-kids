'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckSquare, Calendar, Trophy, Users } from 'lucide-react';

const tabs = [
  { href: '/today', icon: CheckSquare, label: 'Today' },
  { href: '/calendar', icon: Calendar, label: 'Calendar' },
  { href: '/rewards', icon: Trophy, label: 'Rewards' },
  { href: '/parent', icon: Users, label: 'Parent' },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-50 safe-area-bottom" aria-label="Main navigation">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
        {tabs.map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href || pathname.startsWith(href + '/');
          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? 'page' : undefined}
              aria-label={label}
              className="flex flex-col items-center justify-center flex-1 h-full relative"
            >
              <motion.div
                animate={{
                  color: isActive ? '#6C5CE7' : '#636E72',
                  scale: isActive ? 1.1 : 1,
                }}
                className="flex flex-col items-center gap-0.5"
              >
                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} aria-hidden="true" />
                {isActive && (
                  <motion.span
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs font-heading font-bold"
                    style={{ color: '#6C5CE7' }}
                  >
                    {label}
                  </motion.span>
                )}
              </motion.div>
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-12 h-1 rounded-full bg-primary"
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
