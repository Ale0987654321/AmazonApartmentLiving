interface WaveDividerProps {
  color?: string;
  position?: 'top' | 'bottom';
  height?: number;
}

export default function WaveDivider({
  color = '#1F5E20',
  position = 'bottom',
  height = 60,
}: WaveDividerProps) {
  const viewBox = position === 'bottom' ? '0 0 1200 120' : '0 0 1200 120';
  const pathD =
    position === 'bottom'
      ? 'M0,40 Q300,0 600,40 T1200,40 L1200,120 L0,120 Z'
      : 'M0,80 Q300,120 600,80 T1200,80 L1200,0 L0,0 Z';

  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="none"
      className="w-full"
      style={{ height: `${height}px` }}
    >
      <path d={pathD} fill={color} />
    </svg>
  );
}
