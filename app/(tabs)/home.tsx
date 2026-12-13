import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { AppText, OptionRow, RoundButton, Screen, useScale } from '../../src/components/ui';
import { HeartIcon, ThemeIcon } from '../../src/components/icons';
import { MotherIcon } from '../../src/components/MotherArt';
import { useAuth } from '../../src/lib/auth';
import { useTheme } from '../../src/theme';

function greeting(hour: number) {
  if (hour < 5) return 'Peace be with you tonight';
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  if (hour < 21) return 'Good evening';
  return 'Peace be with you tonight';
}

export default function Home() {
  const router = useRouter();
  const { toggle, colors } = useTheme();
  const { name } = useAuth();
  const { s } = useScale();
  const first = name.trim().split(/\s+/)[0];

  return (
    <Screen center tabs>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 26 }}>
        <View style={{ flex: 1, paddingRight: 12 }}>
          <AppText variant="label" style={{ color: colors.accent, marginBottom: 6 }}>
            {`${greeting(new Date().getHours())}${first ? `, ${first}` : ''}`}
          </AppText>
          <AppText variant="heading">How are you today?</AppText>
        </View>
        <RoundButton icon={<ThemeIcon color={colors.text} />} accessibilityLabel="Dark or light mode" onPress={toggle} />
      </View>
      <OptionRow
        icon={<HeartIcon color={colors.accent} size={26 * s} />}
        title="How are you feeling?"
        hint="Pick a feeling and find guidance"
        onPress={() => router.push('/feelings')}
      />
      <OptionRow
        icon={<MotherIcon color={colors.accent} size={28 * s} />}
        title="Motherhood"
        hint="Pregnancy to newborn, at your pace"
        onPress={() => router.push('/motherhood')}
      />
    </Screen>
  );
}
