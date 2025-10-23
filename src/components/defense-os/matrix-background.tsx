'use client';

import React, { useEffect, useState } from 'react';

const CHARS = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン'.split('');
const STREAM_COUNT = 50;

type Raindrop = {
  id: number;
  x: number;
  y: number;
  char: string;
  duration: number;
  delay: number;
};

export function MatrixBackground() {
  const [raindrops, setRaindrops] = useState<Raindrop[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const createRaindrop = (id: number): Raindrop => ({
      id,
      x: Math.random() * 100,
      y: -10, // Start off-screen
      char: CHARS[Math.floor(Math.random() * CHARS.length)],
      duration: Math.random() * 3 + 2, // 2s to 5s
      delay: Math.random() * 5, // 0s to 5s delay
    });

    setRaindrops(Array.from({ length: STREAM_COUNT }, (_, i) => createRaindrop(i)));

    const intervalId = setInterval(() => {
      setRaindrops(prevDrops => {
        const newDrops = [...prevDrops];
        // Respawn a few drops to keep it dynamic
        for (let i = 0; i < 5; i++) {
          const indexToReplace = Math.floor(Math.random() * STREAM_COUNT);
          newDrops[indexToReplace] = createRaindrop(indexToReplace);
        }
        return newDrops;
      });
    }, 5000); // Refresh all drops every 5 seconds

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full z-0 overflow-hidden pointer-events-none opacity-20">
      {raindrops.map(drop => (
        <div
          key={drop.id}
          className="absolute text-primary text-xs font-code animate-fall"
          style={
            {
              left: `${drop.x}vw`,
              '--start-y': `${drop.y}vh`,
              '--end-y': '110vh',
              animationDuration: `${drop.duration}s`,
              animationDelay: `${drop.delay}s`,
            } as React.CSSProperties
          }
        >
          {drop.char}
        </div>
      ))}
      <style jsx>{`
        @keyframes fall {
          from {
            transform: translateY(var(--start-y));
          }
          to {
            transform: translateY(var(--end-y));
          }
        }
        .animate-fall {
          animation: fall linear infinite;
        }
      `}</style>
    </div>
  );
}
