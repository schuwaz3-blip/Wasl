import Svg, { Circle, Path } from 'react-native-svg';

type P = { size?: number; color: string };
const base = (color: string) => ({
  stroke: color,
  strokeWidth: 1.8,
  fill: 'none',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
});

/** WASL mark: a gold crescent and star inside a thin ring. */
export function Logo({ size = 84, color, ring }: P & { ring: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Circle cx={50} cy={50} r={46} stroke={ring} strokeWidth={1.4} fill="none" opacity={0.7} />
      <Circle cx={50} cy={50} r={40} stroke={ring} strokeWidth={0.6} fill="none" opacity={0.35} />
      {/* Crescent: outer circle minus offset inner circle */}
      <Path d="M58 24 A28 28 0 1 0 58 76 A22 22 0 1 1 58 24 Z" fill={color} />
      {/* Five-point star */}
      <Path
        d="M70 40 L72.6 46.4 L79.5 46.9 L74.2 51.3 L75.9 58 L70 54.4 L64.1 58 L65.8 51.3 L60.5 46.9 L67.4 46.4 Z"
        fill={color}
      />
    </Svg>
  );
}

export function BookIcon({ size = 26, color }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5Z" {...base(color)} />
      <Path d="M12 6.5v13" {...base(color)} />
    </Svg>
  );
}

export function LanternIcon({ size = 26, color }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M12 2v2M9 4h6l1 3H8l1-3Z" {...base(color)} />
      <Path d="M8 7c-1.5 2-1.5 8 0 10h8c1.5-2 1.5-8 0-10" {...base(color)} />
      <Path d="M12 10c-1 1.2-1 2.8 0 4 1-1.2 1-2.8 0-4Z" {...base(color)} />
      <Path d="M9 17l-.5 3h7l-.5-3" {...base(color)} />
    </Svg>
  );
}

export function LeafIcon({ size = 26, color }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M5 19C4 11 9 5 20 4c0 10-5 16-13 15" {...base(color)} />
      <Path d="M5 19c3-5 6-8 10-10" {...base(color)} />
    </Svg>
  );
}

export function ChevronIcon({ size = 20, color }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M9 5l7 7-7 7" {...base(color)} />
    </Svg>
  );
}

export function BackIcon({ size = 20, color }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M15 5l-7 7 7 7" {...base(color)} />
    </Svg>
  );
}

export function HomeIcon({ size = 22, color }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1v-8Z" {...base(color)} />
    </Svg>
  );
}

export function ChatIcon({ size = 22, color }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M4 5h16v11H9l-5 4V5Z" {...base(color)} />
    </Svg>
  );
}

export function PersonIcon({ size = 22, color }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx={12} cy={8} r={4} {...base(color)} />
      <Path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6" {...base(color)} />
    </Svg>
  );
}

export function CheckIcon({ size = 14, color }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M5 12.5l4.5 4.5L19 7" stroke={color} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function ThemeIcon({ size = 20, color }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" {...base(color)} />
    </Svg>
  );
}

export function HeartIcon({ size = 26, color }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" {...base(color)} />
    </Svg>
  );
}
