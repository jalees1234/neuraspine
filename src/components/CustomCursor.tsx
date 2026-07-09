import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const check = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setIsPointer(
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') !== null ||
        target.closest('a') !== null
      );
    };
    const hide = () => setVisible(false);

    document.addEventListener('mousemove', move);
    document.addEventListener('mouseover', check);
    document.addEventListener('mouseleave', hide);
    return () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', check);
      document.removeEventListener('mouseleave', hide);
    };
  }, []);

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) return null;

  return (
    <>
      {/* Outer ring */}
      <motion.div
        animate={{
          x: pos.x - 20,
          y: pos.y - 20,
          scale: isPointer ? 1.8 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.5 }}
        className="pointer-events-none fixed top-0 left-0 w-10 h-10 rounded-full border-2 border-purple/40 z-[9998]"
      />
      {/* Inner dot */}
      <motion.div
        animate={{
          x: pos.x - 4,
          y: pos.y - 4,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
        className="pointer-events-none fixed top-0 left-0 w-2 h-2 rounded-full bg-purple z-[9998]"
      />
    </>
  );
}
