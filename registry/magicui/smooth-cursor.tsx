import { useEffect, useRef, useState, type ReactNode } from 'react';

interface Position {
  x: number;
  y: number;
}

export interface SpringConfig {
  damping?: number;
  stiffness?: number;
  mass?: number;
  restDelta?: number;
}

export interface SmoothCursorProps {
  cursor?: ReactNode;
  springConfig?: SpringConfig;
}

function DefaultCursorSVG() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={28}
      height={30}
      viewBox="0 0 50 54"
      fill="none"
      style={{
        filter: 'drop-shadow(0 3px 8px rgba(0, 0, 0, 0.22))',
      }}
    >
      <path
        d="M42.6817 41.1495L27.5103 6.79925C26.7269 5.02557 24.2082 5.02558 23.3927 6.79925L7.59814 41.1495C6.75833 42.9759 8.52712 44.8902 10.4125 44.1954L24.3757 39.0496C24.8829 38.8627 25.4385 38.8627 25.9422 39.0496L39.8121 44.1954C41.6849 44.8902 43.4884 42.9759 42.6817 41.1495Z"
        fill="var(--theme-ink)"
      />
      <path
        d="M43.7146 40.6933L28.5431 6.34306C27.3556 3.65428 23.5772 3.69516 22.3668 6.32755L6.57226 40.6778C5.3134 43.4156 7.97238 46.298 10.803 45.2549L24.7662 40.109C25.0221 40.0147 25.2999 40.0156 25.5494 40.1082L39.4193 45.254C42.2261 46.2953 44.9254 43.4347 43.7146 40.6933Z"
        stroke="var(--theme-card)"
        strokeWidth={2.5}
      />
    </svg>
  );
}

export function SmoothCursor({
  cursor = <DefaultCursorSVG />,
  springConfig = {
    damping: 36,
    stiffness: 360,
    mass: 1,
    restDelta: 0.001,
  },
}: SmoothCursorProps) {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const cursorRef = useRef<HTMLDivElement>(null);
  const isVisibleRef = useRef(false);
  const targetPos = useRef<Position>({ x: -100, y: -100 });
  const currentPos = useRef<Position>({ x: -100, y: -100 });
  const velPos = useRef<Position>({ x: 0, y: 0 });

  const lastMousePos = useRef<Position>({ x: 0, y: 0 });
  const lastMoveTime = useRef<number>(0);

  const targetAngle = useRef(0);
  const currentAngle = useRef(0);
  const velAngle = useRef(0);

  const targetScale = useRef(1);
  const currentScale = useRef(1);
  const velScale = useRef(0);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncCapability = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };

    syncCapability();
    finePointer.addEventListener('change', syncCapability);
    reducedMotion.addEventListener('change', syncCapability);

    return () => {
      finePointer.removeEventListener('change', syncCapability);
      reducedMotion.removeEventListener('change', syncCapability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('smooth-cursor-active');
      return;
    }

    const damping = springConfig.damping ?? 36;
    const stiffness = springConfig.stiffness ?? 360;
    const mass = springConfig.mass ?? 1;

    let rafId = 0;
    let idleTimeoutId = 0;
    let prevTime = performance.now();

    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      const pos = { x: e.clientX, y: e.clientY };

      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        currentPos.current = { ...pos };
        targetPos.current = { ...pos };
        lastMousePos.current = { ...pos };
        lastMoveTime.current = now;
        document.documentElement.classList.add('smooth-cursor-active');
        setVisible(true);
        return;
      }

      const dtMs = Math.max(1, now - lastMoveTime.current);
      const dx = pos.x - lastMousePos.current.x;
      const dy = pos.y - lastMousePos.current.y;
      const vx = dx / dtMs;
      const vy = dy / dtMs;
      const speed = Math.hypot(vx, vy);

      targetPos.current = pos;
      lastMousePos.current = pos;
      lastMoveTime.current = now;

      if (speed > 0.1) {
        const rawAngle = Math.atan2(vy, vx) * (180 / Math.PI) + 90;
        let diff = rawAngle - targetAngle.current;
        if (diff > 180) diff -= 360;
        if (diff < -180) diff += 360;
        targetAngle.current += diff;
        targetScale.current = 0.92;

        window.clearTimeout(idleTimeoutId);
        idleTimeoutId = window.setTimeout(() => {
          targetScale.current = 1;
        }, 150);
      }
    };

    const handleMouseLeave = () => {
      if (isVisibleRef.current) {
        isVisibleRef.current = false;
        setVisible(false);
        document.documentElement.classList.remove('smooth-cursor-active');
      }
    };

    const handleMouseDown = () => {
      targetScale.current = 0.85;
    };

    const handleMouseUp = () => {
      targetScale.current = 1;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.004, (now - prevTime) / 1000));
      prevTime = now;

      // Spring step for X/Y
      const fx = (targetPos.current.x - currentPos.current.x) * stiffness - velPos.current.x * damping;
      const fy = (targetPos.current.y - currentPos.current.y) * stiffness - velPos.current.y * damping;
      velPos.current.x += (fx / mass) * dt;
      velPos.current.y += (fy / mass) * dt;
      currentPos.current.x += velPos.current.x * dt;
      currentPos.current.y += velPos.current.y * dt;

      // Spring step for Rotation
      const fAngle = (targetAngle.current - currentAngle.current) * 320 - velAngle.current * 34;
      velAngle.current += fAngle * dt;
      currentAngle.current += velAngle.current * dt;

      // Spring step for Scale
      const fScale = (targetScale.current - currentScale.current) * 420 - velScale.current * 32;
      velScale.current += fScale * dt;
      currentScale.current += velScale.current * dt;

      if (cursorRef.current && isVisibleRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentPos.current.x.toFixed(2)}px, ${currentPos.current.y.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${currentAngle.current.toFixed(2)}deg) scale(${currentScale.current.toFixed(3)})`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(idleTimeoutId);
      document.documentElement.classList.remove('smooth-cursor-active');
    };
  }, [enabled, springConfig.damping, springConfig.stiffness, springConfig.mass]);

  if (!enabled) {
    return null;
  }

  return (
    <div
      ref={cursorRef}
      data-testid="smooth-cursor"
      data-active={visible ? 'true' : 'false'}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 9999,
        pointerEvents: 'none',
        willChange: 'transform, opacity',
        opacity: visible ? 1 : 0,
        transition: 'opacity 140ms ease',
      }}
    >
      {cursor}
    </div>
  );
}
