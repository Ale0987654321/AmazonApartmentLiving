import { motion } from 'framer-motion';

interface LeafAccentProps {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  size?: 'sm' | 'md' | 'lg';
  opacity?: number;
  delay?: number;
}

export default function LeafAccent({
  position = 'top-right',
  size = 'md',
  opacity = 0.15,
  delay = 0,
}: LeafAccentProps) {
  const sizeMap = {
    sm: 'w-20 h-20',
    md: 'w-32 h-32',
    lg: 'w-48 h-48',
  };

  const positionMap = {
    'top-left': 'top-0 left-0 -translate-x-1/3 -translate-y-1/3',
    'top-right': 'top-0 right-0 translate-x-1/3 -translate-y-1/3',
    'bottom-left': 'bottom-0 left-0 -translate-x-1/3 translate-y-1/3',
    'bottom-right': 'bottom-0 right-0 translate-x-1/3 translate-y-1/3',
  };

  return (
    <motion.div
      initial={{ opacity: 0, rotate: -20, scale: 0.8 }}
      animate={{ opacity, rotate: 0, scale: 1 }}
      transition={{ duration: 1, delay }}
      className={`absolute ${positionMap[position]} ${sizeMap[size]} pointer-events-none`}
    >
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full text-primary"
        fill="currentColor"
      >
        {/* Leaf shape */}
        <path d="M100 20 Q150 80 140 160 Q100 180 60 160 Q50 80 100 20 Z" />
        {/* Leaf vein */}
        <line x1="100" y1="20" x2="100" y2="170" stroke="currentColor" strokeWidth="2" opacity="0.3" />
      </svg>
    </motion.div>
  );
}
