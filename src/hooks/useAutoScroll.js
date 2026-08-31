import { useEffect } from 'react';

export default function useAutoScroll(trackRef, dragRef, { speed = 0.6, breakpoint = 900 } = {}) {
  useEffect(() => {
    let raf;
    let active = window.innerWidth <= breakpoint;

    function onResize() {
      active = window.innerWidth <= breakpoint;
    }
    window.addEventListener('resize', onResize);

    function step() {
      const el = trackRef.current;
      const maxScroll = el ? el.scrollWidth - el.clientWidth : 0;
      if (active && el && !dragRef.current.active && maxScroll > 20) {
        el.scrollLeft += speed;
        if (el.scrollLeft >= maxScroll - 1) {
          el.scrollLeft = 0;
        }
      }
      raf = requestAnimationFrame(step);
    }
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [trackRef, dragRef, speed, breakpoint]);
}
