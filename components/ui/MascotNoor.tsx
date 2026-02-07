'use client';

import { motion } from 'framer-motion';

interface MascotNoorProps {
  expression?: 'happy' | 'excited' | 'sleeping' | 'proud' | 'waving';
  size?: number;
  className?: string;
}

export default function MascotNoor({
  expression = 'happy',
  size = 120,
  className = '',
}: MascotNoorProps) {
  const eyeVariant = {
    happy: { scaleY: 1 },
    excited: { scaleY: [1, 0.3, 1] },
    sleeping: { scaleY: 0.1 },
    proud: { scaleY: 0.7 },
    waving: { scaleY: 1 },
  };

  const bodyVariant = {
    happy: { rotate: 0, y: 0 },
    excited: { rotate: [0, -5, 5, 0], y: [0, -8, 0] },
    sleeping: { rotate: 5, y: 3 },
    proud: { rotate: 0, y: -3 },
    waving: { rotate: [-3, 3, -3] },
  };

  return (
    <motion.div
      className={`inline-flex items-center justify-center ${className}`}
      animate={bodyVariant[expression]}
      transition={{
        repeat: expression === 'excited' || expression === 'waving' ? Infinity : 0,
        duration: expression === 'excited' ? 0.6 : 1,
        repeatDelay: 0.5,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Star body */}
        <motion.path
          d="M60 8L73.5 38.5L107 43L82 67L88 100L60 85L32 100L38 67L13 43L46.5 38.5L60 8Z"
          fill="#FDCB6E"
          stroke="#F9A825"
          strokeWidth="2"
          animate={{
            scale: expression === 'excited' ? [1, 1.05, 1] : 1,
          }}
          transition={{ repeat: Infinity, duration: 1 }}
        />

        {/* Left eye */}
        <motion.ellipse
          cx="47"
          cy="52"
          rx="4"
          ry="5"
          fill="#2D3436"
          animate={eyeVariant[expression]}
          transition={{
            repeat: expression === 'excited' ? Infinity : 0,
            duration: 0.3,
            repeatDelay: 2,
          }}
        />

        {/* Right eye */}
        <motion.ellipse
          cx="73"
          cy="52"
          rx="4"
          ry="5"
          fill="#2D3436"
          animate={eyeVariant[expression]}
          transition={{
            repeat: expression === 'excited' ? Infinity : 0,
            duration: 0.3,
            repeatDelay: 2,
          }}
        />

        {/* Eye sparkles */}
        {expression !== 'sleeping' && (
          <>
            <circle cx="49" cy="50" r="1.5" fill="white" />
            <circle cx="75" cy="50" r="1.5" fill="white" />
          </>
        )}

        {/* Mouth */}
        {expression === 'happy' || expression === 'waving' ? (
          <path
            d="M52 62Q60 70 68 62"
            stroke="#2D3436"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
        ) : expression === 'excited' ? (
          <ellipse cx="60" cy="64" rx="6" ry="5" fill="#2D3436" />
        ) : expression === 'sleeping' ? (
          <path
            d="M54 64H66"
            stroke="#2D3436"
            strokeWidth="2"
            strokeLinecap="round"
          />
        ) : (
          // proud
          <path
            d="M50 61Q60 72 70 61"
            stroke="#2D3436"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
        )}

        {/* Blush */}
        {expression !== 'sleeping' && (
          <>
            <circle cx="42" cy="60" r="4" fill="#FFB8B8" opacity="0.5" />
            <circle cx="78" cy="60" r="4" fill="#FFB8B8" opacity="0.5" />
          </>
        )}

        {/* Sleeping Zzz */}
        {expression === 'sleeping' && (
          <motion.text
            x="80"
            y="35"
            fill="#636E72"
            fontSize="14"
            fontWeight="bold"
            animate={{ opacity: [0, 1, 0], y: [35, 25] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            Z
          </motion.text>
        )}

        {/* Waving arm */}
        {expression === 'waving' && (
          <motion.path
            d="M88 55L100 40L105 35"
            stroke="#FDCB6E"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
            animate={{ rotate: [-10, 20, -10] }}
            transition={{ repeat: Infinity, duration: 0.5 }}
            style={{ transformOrigin: '88px 55px' }}
          />
        )}
      </svg>
    </motion.div>
  );
}
