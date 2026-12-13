import { ActivityIndicator, Image, Pressable, View } from 'react-native';
import { useTheme } from '../theme';

// Official artwork from the Quran Foundation "Sign in with Quran ID" partner kit.
// Do not rebuild, recolour or stretch it. Green for dark mode, Dark on light surfaces.
const ART = {
  green: 'https://brand.quran.foundation/quran-id/partner-kit/assets/png/quran-id-button-green@2x.png',
  dark: 'https://brand.quran.foundation/quran-id/partner-kit/assets/png/quran-id-button-dark@2x.png',
};

export function QuranIdButton({ onPress, busy }: { onPress: () => void; busy?: boolean }) {
  const { mode, colors } = useTheme();
  return (
    <View style={{ alignItems: 'center', paddingVertical: 24 }}>
      <Pressable
        onPress={onPress}
        disabled={busy}
        accessibilityRole="button"
        accessibilityLabel="Sign in with Quran ID"
        style={({ pressed }) => ({
          minHeight: 44,
          justifyContent: 'center',
          opacity: busy ? 0.5 : pressed ? 0.88 : 1,
          transform: [{ scale: pressed ? 0.985 : 1 }],
        })}
      >
        <Image
          source={{ uri: mode === 'dark' ? ART.green : ART.dark }}
          style={{ width: 237, height: 48 }}
          resizeMode="contain"
          accessibilityLabel="Sign in with Quran ID"
        />
      </Pressable>
      {busy ? <ActivityIndicator color={colors.highlight} style={{ marginTop: 12 }} /> : null}
    </View>
  );
}
