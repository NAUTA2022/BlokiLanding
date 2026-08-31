import { useEffect } from 'react';

export default function GlobalGridField() {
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

  return <div className="grid-field grid-field-global grid-field-light" aria-hidden="true" />;
}
