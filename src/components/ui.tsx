import React from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextProps,
  TextStyle,
  View,
  ViewStyle,
  useWindowDimensions,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { fonts, useTheme } from '../theme';
import { Sky } from './Sky';
import { MotherArt } from './MotherArt';
import { BackIcon, ChevronIcon } from './icons';

/** Bigger type and spacing on computers; phones stay as they are. */
export function useScale() {
  const { width } = useWindowDimensions();
  const wide = width >= 900;
  return { wide, s: wide ? 1.16 : 1, column: wide ? 680 : 560 };
}

/** Space the bottom tab bar needs (web leaves room for the host's corner badge). */
export const TAB_BAR_BOTTOM = Platform.OS === 'web' ? 64 : 24;

export function Screen({
  children,
  center,
  art,
  tabs,
}: {
  children: React.ReactNode;
  /** Place the content in the vertical middle of the screen. */
  center?: boolean;
  /** Faint mother-and-baby drawing behind the content. */
  art?: boolean;
  /** Screen sits above the bottom tab bar. */
  tabs?: boolean;
}) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { s, column } = useScale();
  return (
    <LinearGradient colors={[colors.bg1, colors.bg2]} style={styles.flex}>
      <Sky />
      {art ? <MotherArt /> : null}
      <ScrollView
        style={styles.flex}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: center ? 'center' : 'flex-start',
          paddingTop: insets.top + 16 * s,
          paddingHorizontal: 18 * s,
          paddingBottom: tabs ? TAB_BAR_BOTTOM + 110 : center ? 32 : 60,
          width: '100%',
          maxWidth: column,
          alignSelf: 'center',
        }}
      >
        {children}
      </ScrollView>
    </LinearGradient>
  );
}

type GlassCardProps = {
  children: React.ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  style?: ViewStyle;
  accessibilityLabel?: string;
};

export function GlassCard({ children, onPress, disabled, style, accessibilityLabel }: GlassCardProps) {
  const { colors, mode } = useTheme();
  const { s } = useScale();
  const content = (
    <View
      style={[
        styles.card,
        { borderColor: colors.glassBorder, opacity: disabled ? 0.45 : 1, borderRadius: 24 * s },
        style,
      ]}
    >
      <BlurView intensity={40} tint={mode} style={StyleSheet.absoluteFill} />
      <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.glass }]} />
      <View style={{ padding: 20 * s }}>{children}</View>
    </View>
  );
  if (onPress && !disabled) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        style={({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => ({
          opacity: pressed ? 0.85 : 1,
          transform: [{ translateY: hovered ? -2 : 0 }],
        })}
      >
        {content}
      </Pressable>
    );
  }
  return content;
}

type Variant = 'title' | 'heading' | 'cardTitle' | 'body' | 'muted' | 'small' | 'ref' | 'arabic' | 'label';

export function AppText({
  variant = 'body',
  style,
  children,
  ...rest
}: TextProps & { variant?: Variant }) {
  const { colors } = useTheme();
  const { s } = useScale();
  const variants: Record<Variant, TextStyle> = {
    title: { fontSize: 38 * s, fontFamily: fonts.title, color: colors.text, letterSpacing: 1 },
    heading: { fontSize: 28 * s, lineHeight: 36 * s, fontFamily: fonts.title, color: colors.text },
    cardTitle: { fontSize: 20 * s, lineHeight: 27 * s, fontFamily: fonts.title, color: colors.text },
    body: { fontSize: 16 * s, lineHeight: 25 * s, fontFamily: fonts.body, color: colors.text },
    muted: { fontSize: 15 * s, lineHeight: 23 * s, fontFamily: fonts.body, color: colors.muted },
    small: { fontSize: 12.5 * s, lineHeight: 18 * s, fontFamily: fonts.body, color: colors.muted, textAlign: 'center' },
    ref: { fontSize: 13 * s, fontFamily: fonts.bodyBold, color: colors.accent, letterSpacing: 0.6, textTransform: 'uppercase' },
    label: { fontSize: 12 * s, fontFamily: fonts.bodyBold, color: colors.muted, letterSpacing: 1.2, textTransform: 'uppercase' },
    arabic: {
      fontSize: 32 * s,
      lineHeight: 62 * s,
      color: colors.text,
      textAlign: 'center',
      writingDirection: 'rtl',
    },
  };
  return (
    <Text {...rest} style={[variants[variant], style]}>
      {children}
    </Text>
  );
}

export function Button({
  label,
  onPress,
  kind = 'primary',
  style,
}: {
  label: string;
  onPress: () => void;
  kind?: 'primary' | 'glass';
  style?: ViewStyle;
}) {
  const { colors } = useTheme();
  const { s } = useScale();
  const primary = kind === 'primary';
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.btn,
        { paddingVertical: 15 * s },
        primary
          ? { backgroundColor: colors.primary }
          : { backgroundColor: colors.glass, borderWidth: 1, borderColor: colors.glassBorder },
        { opacity: pressed ? 0.85 : 1 },
        style,
      ]}
    >
      <Text style={{ color: primary ? colors.onPrimary : colors.text, fontFamily: fonts.bodyBold, fontSize: 16 * s }}>
        {label}
      </Text>
    </Pressable>
  );
}

/** A soft glass tile for the feelings grid. */
export function Tile({ label, onPress }: { label: string; onPress: () => void }) {
  const { colors, mode } = useTheme();
  const { s } = useScale();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => [
        styles.tile,
        {
          borderColor: hovered ? colors.accent : colors.glassBorder,
          minHeight: 76 * s,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <BlurView intensity={30} tint={mode} style={StyleSheet.absoluteFill} />
      <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.glass }]} />
      <View style={[styles.tileDot, { backgroundColor: colors.accent }]} />
      <Text style={{ color: colors.text, fontFamily: fonts.bodyMedium, fontSize: 15.5 * s, lineHeight: 21 * s }}>
        {label}
      </Text>
    </Pressable>
  );
}

/** A card with an icon, title, hint and arrow; greyed out with a "Coming soon" tag when disabled. */
export function OptionRow({
  icon,
  title,
  hint,
  onPress,
  disabled,
}: {
  icon: React.ReactNode;
  title: string;
  hint: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  const { colors } = useTheme();
  const { s } = useScale();
  return (
    <GlassCard onPress={onPress} disabled={disabled} accessibilityLabel={title}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 * s }}>
        <View style={[styles.iconWell, { borderColor: colors.glassBorder, width: 50 * s, height: 50 * s }]}>{icon}</View>
        <View style={{ flex: 1 }}>
          <AppText variant="cardTitle">{title}</AppText>
          <AppText variant="muted">{hint}</AppText>
        </View>
        {disabled ? (
          <View style={[styles.pill, { borderColor: colors.glassBorder }]}>
            <AppText variant="label" style={{ fontSize: 10.5 * s }}>
              Coming soon
            </AppText>
          </View>
        ) : (
          <ChevronIcon color={colors.accent} size={20 * s} />
        )}
      </View>
    </GlassCard>
  );
}

export function RoundButton({
  label,
  icon,
  onPress,
  accessibilityLabel,
}: {
  label?: string;
  icon?: React.ReactNode;
  onPress: () => void;
  accessibilityLabel?: string;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.round,
        { backgroundColor: colors.glass, borderColor: colors.glassBorder, opacity: pressed ? 0.8 : 1 },
      ]}
    >
      {icon ?? <Text style={{ color: colors.text, fontSize: 20 }}>{label}</Text>}
    </Pressable>
  );
}

export function BackButton() {
  const router = useRouter();
  const { colors } = useTheme();
  return (
    <View style={{ marginBottom: 20, alignItems: 'flex-start' }}>
      <RoundButton
        icon={<BackIcon color={colors.text} />}
        accessibilityLabel="Back"
        onPress={() => (router.canGoBack() ? router.back() : router.replace('/home'))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  card: { borderWidth: 1, overflow: 'hidden', marginBottom: 14 },
  btn: { borderRadius: 999, alignItems: 'center', marginBottom: 12 },
  tile: {
    flexBasis: '47%',
    flexGrow: 1,
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
    paddingVertical: 16,
    paddingHorizontal: 16,
    justifyContent: 'flex-end',
  },
  tileDot: { width: 6, height: 6, borderRadius: 3, marginBottom: 10, opacity: 0.8 },
  iconWell: { borderRadius: 16, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  pill: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
  round: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
