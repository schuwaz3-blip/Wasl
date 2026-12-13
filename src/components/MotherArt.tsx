import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { useTheme } from '../theme';

// A very faint line drawing of a mother cradling her baby, for the motherhood screens.
export const MotherArt = memo(function MotherArt() {
  const { colors } = useTheme();
  const stroke = { stroke: colors.lineArt, strokeWidth: 2.2, fill: 'none', strokeLinecap: 'round' as const };
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.wrap]}>
      <Svg viewBox="0 0 200 240" width="88%" height="78%" style={{ maxWidth: 520, opacity: 0.07 }}>
        {/* Head and veil */}
        <Circle cx={92} cy={58} r={21} {...stroke} />
        <Path d="M68 66 C62 30 116 20 120 52 C123 74 118 92 132 108" {...stroke} />
        <Path d="M70 70 C58 92 52 124 56 206" {...stroke} />
        {/* Back and shoulder */}
        <Path d="M114 84 C138 104 150 146 146 206" {...stroke} />
        {/* Arms holding the baby */}
        <Path d="M58 128 C78 150 122 154 144 132" {...stroke} />
        <Path d="M64 118 C80 104 100 102 116 110" {...stroke} />
        {/* Baby */}
        <Circle cx={124} cy={116} r={12} {...stroke} />
        <Path d="M112 122 C96 132 80 134 66 126" {...stroke} />
        <Path d="M114 128 C102 140 86 142 72 136" {...stroke} />
        {/* Mother's gaze */}
        <Path d="M98 62 C102 66 106 66 109 63" {...stroke} />
      </Svg>
    </View>
  );
});

/** Small icon version of the drawing, for buttons. */
export function MotherIcon({ size = 28, color }: { size?: number; color: string }) {
  const stroke = { stroke: color, strokeWidth: 9, fill: 'none', strokeLinecap: 'round' as const };
  return (
    <Svg viewBox="40 20 120 200" width={size} height={size}>
      <Circle cx={92} cy={58} r={21} {...stroke} />
      <Path d="M70 70 C58 92 52 124 56 206" {...stroke} />
      <Path d="M114 84 C138 104 150 146 146 206" {...stroke} />
      <Path d="M58 128 C78 150 122 154 144 132" {...stroke} />
      <Circle cx={124} cy={116} r={12} {...stroke} />
    </Svg>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center' },
});
