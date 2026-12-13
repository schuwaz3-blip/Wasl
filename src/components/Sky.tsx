import React, { memo, useEffect, useMemo, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useTheme } from '../theme';

// A light, fixed night sky: one SVG of static stars plus a few twinkling ones.
// Positions use a seeded random, so the sky looks the same on every screen.

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

type Star = { x: number; y: number; r: number; o: number };

function makeStars(count: number, seed: number, rMin: number, rMax: number, oMin: number, oMax: number): Star[] {
  const rand = seeded(seed);
  return Array.from({ length: count }, () => ({
    x: rand() * 100,
    y: rand() * 100,
    r: rMin + rand() * (rMax - rMin),
    o: oMin + rand() * (oMax - oMin),
  }));
}

const Twinkle = memo(function Twinkle({ star, color, delay }: { star: Star; color: string; delay: number }) {
  const v = useRef(new Animated.Value(0.25)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(v, { toValue: 1, duration: 2600, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(v, { toValue: 0.25, duration: 2600, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [v, delay]);
  const size = star.r * 2;
  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute',
        left: `${star.x}%`,
        top: `${star.y}%`,
        width: size,
        height: size,
        borderRadius: star.r,
        backgroundColor: color,
        opacity: v,
        shadowColor: color,
        shadowOpacity: 0.9,
        shadowRadius: 4,
      }}
    />
  );
});

export const Sky = memo(function Sky() {
  const { mode, colors } = useTheme();
  const dark = mode === 'dark';

  const small = useMemo(
    () => (dark ? makeStars(110, 7, 0.5, 1.1, 0.25, 0.7) : makeStars(36, 11, 0.6, 1.2, 0.08, 0.2)),
    [dark]
  );
  const bright = useMemo(
    () => (dark ? makeStars(9, 23, 1.3, 1.9, 0.6, 0.9) : makeStars(6, 29, 1.1, 1.6, 0.15, 0.28)),
    [dark]
  );
  const twinkles = useMemo(() => (dark ? makeStars(6, 41, 1.2, 1.7, 1, 1) : []), [dark]);

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width="100%" height="100%">
        {small.map((s, i) => (
          <Circle key={`s${i}`} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r} fill={colors.star} opacity={s.o} />
        ))}
        {bright.map((s, i) => (
          <Circle key={`b${i}`} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r} fill={colors.starBright} opacity={s.o} />
        ))}
      </Svg>
      {twinkles.map((s, i) => (
        <Twinkle key={`t${i}`} star={s} color={colors.starBright} delay={i * 700} />
      ))}
    </View>
  );
});
