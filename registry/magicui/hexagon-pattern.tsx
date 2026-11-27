import { useId, type SVGProps } from 'react';
import { cn } from '@/lib/utils';

export interface HexagonPatternProps extends SVGProps<SVGSVGElement> {
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  hexagons?: [number, number][];
  className?: string;
}

export function HexagonPattern({
  width = 48,
  height,
  x = 0,
  y = 0,
  hexagons,
  className,
  ...props
}: HexagonPatternProps) {
  const id = useId();
  const radius = width / Math.sqrt(3);
  const patternHeight = height ?? radius * 3;
  const halfW = width / 2;

  const tilePath = [
    `M 0 ${radius * 0.5} L ${halfW} 0 L ${width} ${radius * 0.5}`,
    `M 0 ${radius * 0.5} L 0 ${radius * 1.5}`,
    `M 0 ${radius * 1.5} L ${halfW} ${radius * 2} L ${width} ${radius * 1.5}`,
    `M ${halfW} ${radius * 2} L ${halfW} ${radius * 3}`,
  ].join(' ');

  const getHexagonPoints = (col: number, row: number) => {
    const cx = col * width + (row % 2 === 0 ? halfW : 0);
    const cy = radius + row * (radius * 1.5);
    const points: string[] = [];

    for (let k = 0; k < 6; k += 1) {
      const angle = ((60 * k - 30) * Math.PI) / 180;
      const px = cx + radius * Math.cos(angle);
      const py = cy + radius * Math.sin(angle);
      points.push(`${px.toFixed(2)},${py.toFixed(2)}`);
    }

    return points.join(' ');
  };

  return (
    <svg
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 h-full w-full fill-[var(--theme-accent)]/8 stroke-[var(--theme-ink)]/10',
        className
      )}
      {...props}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={patternHeight}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <path d={tilePath} fill="none" strokeWidth={1} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />
      {hexagons && (
        <svg x={x} y={y} className="overflow-visible">
          {hexagons.map(([col, row]) => (
            <polygon
              key={`${col}-${row}`}
              points={getHexagonPoints(col, row)}
              strokeWidth={1}
              className="fill-[var(--theme-accent)]/10 stroke-[var(--theme-accent)]/25"
            />
          ))}
        </svg>
      )}
    </svg>
  );
}
