"use client";
import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const cursorX = useSpring(0, { damping: 20, stiffness: 250 });
  const cursorY = useSpring(0, { damping: 20, stiffness: 250 });

  const ringX = useSpring(0, { damping: 30, stiffness: 100 });
  const ringY = useSpring(0, { damping: 30, stiffness: 100 });

  useEffect(() => {
    setMounted(true);
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
    };
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [cursorX, cursorY, ringX, ringY]);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] hidden md:block">
      <motion.div
        className="fixed w-2 h-2 bg-accent-green rounded-full -ml-1 -mt-1"
        style={{ x: cursorX, y: cursorY }}
      />
      <motion.div
        className="fixed w-8 h-8 border border-accent-green/30 rounded-full -ml-4 -mt-4"
        style={{ x: ringX, y: ringY }}
      />
    </div>
  );
}
