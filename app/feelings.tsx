import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { AppText, BackButton, Screen, Tile } from '../src/components/ui';
import { FEELINGS } from '../src/data/content';

export default function Feelings() {
  const router = useRouter();
  return (
    <Screen>
      <BackButton />
      <AppText variant="heading">What are you feeling?</AppText>
      <AppText variant="muted">Choose the one closest to now.</AppText>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 22 }}>
        {FEELINGS.map((f) => (
          <Tile key={f.id} label={f.title} onPress={() => router.push(`/options/${f.id}`)} />
        ))}
      </View>
    </Screen>
  );
}
