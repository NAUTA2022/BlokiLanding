import { useEffect, useRef } from 'react';

export default function GlobalDotField() {
  const ref = useRef(null);

  useEffect(() => {
    function onMove(e) {
      if (!ref.current) return;
      ref.current.style.setProperty('--mx', `${e.clientX}px`);
      ref.current.style.setProperty('--my', `${e.clientY}px`);
    }
    function onLeave() {
      if (!ref.current) return;
      ref.current.style.setProperty('--mx', '-9999px');
      ref.current.style.setProperty('--my', '-9999px');
    }
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return <div ref={ref} className="dot-field dot-field-global dot-field-light" aria-hidden="true" />;
}
