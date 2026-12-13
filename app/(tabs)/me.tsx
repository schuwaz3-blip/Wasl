import { useRouter } from 'expo-router';
import { AppText, GlassCard, Screen } from '../../src/components/ui';
import { EmergencyNote } from '../../src/components/Emergency';
import { QuranIdButton } from '../../src/components/QuranIdButton';
import { useAuth } from '../../src/lib/auth';
import { useTheme } from '../../src/theme';

export default function Me() {
  const router = useRouter();
  const { toggle } = useTheme();
  const { session, name, qfSub, isAdmin, signIn, signOut, busy, error } = useAuth();

  return (
    <Screen tabs>
      <AppText variant="heading">Me</AppText>
      <AppText variant="muted" style={{ marginBottom: 20 }}>
        {session ? `Signed in with Quran ID${name ? ` as ${name}` : ''}` : 'Guest'}
      </AppText>

      <GlassCard onPress={toggle}>
        <AppText variant="cardTitle">Dark or light mode</AppText>
        <AppText variant="muted">Tap to switch</AppText>
      </GlassCard>

      {session && qfSub ? (
        <GlassCard>
          <AppText variant="cardTitle">{isAdmin ? 'Founder' : 'Your Quran ID'}</AppText>
          <AppText variant="muted" selectable>
            {`ID number: ${qfSub}`}
          </AppText>
          {isAdmin ? (
            <AppText variant="muted" style={{ marginTop: 6 }}>
              You can reply to mothers from the Chat tab.
            </AppText>
          ) : null}
        </GlassCard>
      ) : null}

      {session ? (
        <GlassCard
          onPress={async () => {
            await signOut();
            router.replace('/');
          }}
        >
          <AppText variant="cardTitle">Sign out</AppText>
          <AppText variant="muted">You can keep using WASL as a guest</AppText>
        </GlassCard>
      ) : (
        <GlassCard>
          <AppText variant="cardTitle">Sign in</AppText>
          <AppText variant="muted">Needed only for chat.</AppText>
          <QuranIdButton onPress={signIn} busy={busy} />
          {error ? <AppText variant="small">{error}</AppText> : null}
        </GlassCard>
      )}

      <GlassCard>
        <AppText variant="cardTitle">About this content</AppText>
        <AppText variant="muted">
          WASL offers reminders, not religious rulings or medical advice. Quran verses and translations come from
          the Quran Foundation. The prophetic, scholar and everyday examples are samples awaiting scholar review. For questions about prayer, fasting, or bleeding, ask a qualified scholar. For health concerns, see
          a doctor or midwife.
        </AppText>
      </GlassCard>

      <EmergencyNote />
    </Screen>
  );
}
