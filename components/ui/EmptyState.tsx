'use client';

import MascotNoor from './MascotNoor';

interface EmptyStateProps {
  title: string;
  description?: string;
  expression?: 'happy' | 'excited' | 'sleeping' | 'proud' | 'waving';
}

export default function EmptyState({
  title,
  description,
  expression = 'happy',
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
      <MascotNoor expression={expression} size={100} />
      <h3 className="mt-4 text-xl font-heading font-bold text-text-primary">
        {title}
      </h3>
      {description && (
        <p className="mt-2 text-text-secondary max-w-xs">{description}</p>
      )}
    </div>
  );
}
