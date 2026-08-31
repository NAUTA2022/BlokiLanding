import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CursorFollower() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { damping: 24, stiffness: 220, mass: 0.6 });
  const springY = useSpring(y, { damping: 24, stiffness: 220, mass: 0.6 });

  useEffect(() => {
    function onMove(e) {
      x.set(e.clientX);
      y.set(e.clientY);
    }
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [x, y]);

  return (
    <motion.div
      className="cursor-follower"
      aria-hidden="true"
      style={{ translateX: springX, translateY: springY }}
    />
  );
}
