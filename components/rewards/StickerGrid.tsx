'use client';

import { motion } from 'framer-motion';
import { Sticker } from '@/types';
import EmptyState from '@/components/ui/EmptyState';

interface StickerGridProps {
  stickers: Sticker[];
}

export default function StickerGrid({ stickers }: StickerGridProps) {
  if (stickers.length === 0) {
    return (
      <EmptyState
        title="No stickers yet!"
        description="Complete tasks and earn badges to collect stickers"
        expression="happy"
      />
    );
  }

  return (
    <div className="grid grid-cols-5 gap-3 p-4">
      {stickers.map((sticker, i) => (
        <motion.div
          key={sticker.id}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: i * 0.03, type: 'spring', stiffness: 300 }}
          className="aspect-square flex items-center justify-center bg-accent/10 rounded-kid text-3xl"
          title={sticker.reason}
        >
          {sticker.emoji}
        </motion.div>
      ))}
    </div>
  );
}
