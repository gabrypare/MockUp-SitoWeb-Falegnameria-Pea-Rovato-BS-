import { useRef, useCallback } from 'react';

export function useTilt(intensity = 8) {
  const ref    = useRef(null);
  const frameId = useRef(null);

  const onMouseMove = useCallback((e) => {
    if (frameId.current) cancelAnimationFrame(frameId.current);
    frameId.current = requestAnimationFrame(() => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * intensity}deg) rotateX(${-y * intensity}deg) scale3d(1.02,1.02,1.02)`;
    });
  }, [intensity]);

  const onMouseLeave = useCallback(() => {
    if (frameId.current) cancelAnimationFrame(frameId.current);
    const el = ref.current;
    if (!el) return;
    el.style.transition = 'transform 0.6s cubic-bezier(.25,.8,.25,1)';
    el.style.transform  = 'perspective(900px) rotateY(0deg) rotateX(0deg) scale3d(1,1,1)';
    setTimeout(() => { if (el) el.style.transition = ''; }, 600);
  }, []);

  const onMouseEnter = useCallback(() => {
    const el = ref.current;
    if (el) el.style.transition = 'transform 0.15s ease';
  }, []);

  return { ref, onMouseMove, onMouseLeave, onMouseEnter };
}
