import { useEffect } from 'react';

export default function GlobalDotField() {
  useEffect(() => {
    const root = document.documentElement;
    function onMove(e) {
      root.style.setProperty('--mx', `${e.clientX}px`);
      root.style.setProperty('--my', `${e.clientY}px`);
    }
    function onLeave() {
      root.style.setProperty('--mx', '-9999px');
      root.style.setProperty('--my', '-9999px');
    }
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return <div className="dot-field dot-field-global dot-field-light" aria-hidden="true" />;
}
