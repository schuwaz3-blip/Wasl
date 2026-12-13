import { useRouter } from 'expo-router';
import { AppText, BackButton, GlassCard, Screen } from '../src/components/ui';
import { STAGES } from '../src/data/content';

export default function Motherhood() {
  const router = useRouter();
  return (
    <Screen art>
      <BackButton />
      <AppText variant="heading">Motherhood</AppText>
      <AppText variant="muted" style={{ marginBottom: 18 }}>
        Where are you right now?
      </AppText>
      {STAGES.map((s) => (
        <GlassCard key={s.id} onPress={() => router.push(`/options/${s.id}`)}>
          <AppText variant="cardTitle">{s.title}</AppText>
          <AppText variant="muted">{s.hint}</AppText>
        </GlassCard>
      ))}
      <GlassCard onPress={() => router.push('/chat')}>
        <AppText variant="cardTitle">Talk to someone</AppText>
        <AppText variant="muted">Chat support</AppText>
      </GlassCard>
    </Screen>
  );
}
