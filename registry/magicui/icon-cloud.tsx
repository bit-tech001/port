import { useEffect, useRef, useState } from 'react';

export interface IconCloudProps {
  images?: string[];
  labels?: string[];
  onActiveChange?: (index: number | null) => void;
}

interface SpherePoint {
  x: number;
  y: number;
  z: number;
  id: number;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function IconCloud({ images = [], labels = [], onActiveChange }: IconCloudProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rotationRef = useRef({ x: 0.15, y: 0.25 });
  const mousePosRef = useRef({ x: 0, y: 0 });
  const lastMouseRef = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const isHoveringRef = useRef(false);
  const hoveredIndexRef = useRef<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const targetRotationRef = useRef<{
    x: number;
    y: number;
    startX: number;
    startY: number;
    startTime: number;
    duration: number;
  } | null>(null);

  const iconCanvasesRef = useRef<(HTMLCanvasElement | null)[]>([]);
  const imagesLoadedRef = useRef<boolean[]>([]);
  const pointsRef = useRef<SpherePoint[]>([]);

  // Build Fibonacci sphere coordinates whenever icon count changes
  useEffect(() => {
    const count = images.length;
    const points: SpherePoint[] = [];
    if (count === 0) {
      pointsRef.current = points;
      return;
    }

    const offset = 2 / count;
    const increment = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      const y = i * offset - 1 + offset / 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const phi = i * increment;
      const x = Math.cos(phi) * r;
      const z = Math.sin(phi) * r;
      points.push({ x: x * 115, y: y * 115, z: z * 115, id: i });
    }
    pointsRef.current = points;
  }, [images.length]);

  // Preload & rasterize each image into an offscreen 2x canvas
  useEffect(() => {
    const count = images.length;
    iconCanvasesRef.current = new Array(count).fill(null);
    imagesLoadedRef.current = new Array(count).fill(false);

    if (count === 0) return;

    let cancelled = false;
    images.forEach((src, index) => {
      const offscreen = document.createElement('canvas');
      offscreen.width = 80;
      offscreen.height = 80;
      const ctx = offscreen.getContext('2d');
      if (!ctx) return;

      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.referrerPolicy = 'no-referrer';
      img.onload = () => {
        if (cancelled) return;
        ctx.clearRect(0, 0, 80, 80);
        ctx.drawImage(img, 14, 14, 52, 52);
        iconCanvasesRef.current[index] = offscreen;
        imagesLoadedRef.current[index] = true;
      };
      img.onerror = () => {
        if (cancelled) return;
        // Clean monogram fallback if CDN is blocked offline
        const fallbackText = (labels[index] ?? '•').slice(0, 2).toUpperCase();
        ctx.clearRect(0, 0, 80, 80);
        ctx.fillStyle = '#111111';
        ctx.beginPath();
        ctx.arc(40, 40, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(fallbackText, 40, 41);
        iconCanvasesRef.current[index] = offscreen;
        imagesLoadedRef.current[index] = true;
      };
      img.src = src;
    });

    return () => {
      cancelled = true;
    };
  }, [images, labels]);

  // Main render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId = 0;

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const width = rect.width || 420;
      const height = rect.height || 420;

      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const radiusScale = Math.min(width, height) / 340;
      const isDark = document.documentElement.classList.contains('dark');

      if (targetRotationRef.current) {
        const elapsed = performance.now() - targetRotationRef.current.startTime;
        const progress = Math.min(1, elapsed / targetRotationRef.current.duration);
        const eased = easeOutCubic(progress);
        rotationRef.current.x =
          targetRotationRef.current.startX +
          (targetRotationRef.current.x - targetRotationRef.current.startX) * eased;
        rotationRef.current.y =
          targetRotationRef.current.startY +
          (targetRotationRef.current.y - targetRotationRef.current.startY) * eased;
        if (progress >= 1) {
          targetRotationRef.current = null;
        }
      } else if (!isDraggingRef.current && !prefersReducedMotion) {
        const dx = isHoveringRef.current ? (mousePosRef.current.x - centerX) / width : 0.22;
        const dy = isHoveringRef.current ? (mousePosRef.current.y - centerY) / height : -0.14;
        const speed = isHoveringRef.current ? 0.018 : 0.0055;
        rotationRef.current.x += dy * speed;
        rotationRef.current.y += dx * speed;
      }

      const cosX = Math.cos(rotationRef.current.x);
      const sinX = Math.sin(rotationRef.current.x);
      const cosY = Math.cos(rotationRef.current.y);
      const sinY = Math.sin(rotationRef.current.y);

      const projected = pointsRef.current.map((point) => {
        const sx = point.x * radiusScale;
        const sy = point.y * radiusScale;
        const sz = point.z * radiusScale;

        const rx1 = sx * cosY - sz * sinY;
        const rz1 = sx * sinY + sz * cosY;
        const ry2 = sy * cosX + rz1 * sinX;
        const rz2 = -sy * sinX + rz1 * cosX;

        const depthScale = (rz2 + 240 * radiusScale) / (340 * radiusScale);
        const scale = Math.max(0.45, Math.min(1.22, depthScale));
        const opacity = Math.max(0.22, Math.min(1, (rz2 + 150 * radiusScale) / (230 * radiusScale)));

        return {
          id: point.id,
          screenX: centerX + rx1,
          screenY: centerY + ry2,
          z: rz2,
          scale,
          opacity,
        };
      });

      projected.sort((a, b) => a.z - b.z);

      for (const item of projected) {
        const offscreen = iconCanvasesRef.current[item.id];
        if (!offscreen || !imagesLoadedRef.current[item.id]) continue;

        const isActive = hoveredIndexRef.current === item.id;
        const drawSize = 42 * item.scale * (isActive ? 1.18 : 1);

        ctx.save();
        ctx.globalAlpha = isActive ? 1 : item.opacity;
        ctx.translate(item.screenX, item.screenY);

        if (isDark) {
          ctx.fillStyle = isActive ? 'rgba(255, 255, 255, 0.96)' : 'rgba(246, 244, 239, 0.88)';
          ctx.beginPath();
          ctx.arc(0, 0, drawSize * 0.56, 0, Math.PI * 2);
          ctx.fill();
        } else if (isActive) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
          ctx.beginPath();
          ctx.arc(0, 0, drawSize * 0.58, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.drawImage(offscreen, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
        ctx.restore();
      }

      ctx.restore();
      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, []);

  const findNearestIcon = (clientX: number, clientY: number): number | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const mx = clientX - rect.left;
    const my = clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const radiusScale = Math.min(rect.width, rect.height) / 340;

    const cosX = Math.cos(rotationRef.current.x);
    const sinX = Math.sin(rotationRef.current.x);
    const cosY = Math.cos(rotationRef.current.y);
    const sinY = Math.sin(rotationRef.current.y);

    let bestId: number | null = null;
    let bestZ = -Infinity;

    for (const point of pointsRef.current) {
      const sx = point.x * radiusScale;
      const sy = point.y * radiusScale;
      const sz = point.z * radiusScale;

      const rx1 = sx * cosY - sz * sinY;
      const rz1 = sx * sinY + sz * cosY;
      const ry2 = sy * cosX + rz1 * sinX;
      const rz2 = -sy * sinX + rz1 * cosX;

      const screenX = centerX + rx1;
      const screenY = centerY + ry2;
      const dist = Math.hypot(mx - screenX, my - screenY);

      if (dist < 24 * radiusScale && rz2 > bestZ) {
        bestZ = rz2;
        bestId = point.id;
      }
    }
    return bestId;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    isDraggingRef.current = true;
    lastMouseRef.current = { x: e.clientX, y: e.clientY };
    targetRotationRef.current = null;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    mousePosRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    isHoveringRef.current = true;

    if (isDraggingRef.current) {
      const dx = e.clientX - lastMouseRef.current.x;
      const dy = e.clientY - lastMouseRef.current.y;
      rotationRef.current.y += dx * 0.0055;
      rotationRef.current.x -= dy * 0.0055;
      lastMouseRef.current = { x: e.clientX, y: e.clientY };
      return;
    }

    const nearest = findNearestIcon(e.clientX, e.clientY);
    if (nearest !== hoveredIndexRef.current) {
      hoveredIndexRef.current = nearest;
      setHoveredIdx(nearest);
      onActiveChange?.(nearest);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const wasClick =
      Math.abs(e.clientX - lastMouseRef.current.x) < 4 &&
      Math.abs(e.clientY - lastMouseRef.current.y) < 4;
    isDraggingRef.current = false;

    if (wasClick) {
      const clickedId = findNearestIcon(e.clientX, e.clientY);
      if (clickedId !== null) {
        const pt = pointsRef.current[clickedId];
        if (pt) {
          const targetY = -Math.atan2(pt.x, pt.z);
          const targetX = Math.asin(Math.max(-1, Math.min(1, pt.y / 115)));
          targetRotationRef.current = {
            x: targetX,
            y: targetY,
            startX: rotationRef.current.x,
            startY: rotationRef.current.y,
            startTime: performance.now(),
            duration: 600,
          };
          hoveredIndexRef.current = clickedId;
          setHoveredIdx(clickedId);
          onActiveChange?.(clickedId);
        }
      }
    }
  };

  return (
    <canvas
      ref={canvasRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={() => {
        isDraggingRef.current = false;
        isHoveringRef.current = false;
        hoveredIndexRef.current = null;
        setHoveredIdx(null);
        onActiveChange?.(null);
      }}
      aria-label="Interactive 3D technology stack icon cloud"
      role="img"
      style={{ cursor: hoveredIdx !== null ? 'pointer' : 'grab' }}
      className="w-full h-full touch-none select-none"
    />
  );
}
