import { useEffect } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Logo } from '../src/components/icons';
import { AppText, Button, Screen } from '../src/components/ui';
import { QuranIdButton } from '../src/components/QuranIdButton';
import { useAuth } from '../src/lib/auth';
import { useTheme } from '../src/theme';

export default function Welcome() {
  const router = useRouter();
  const { colors } = useTheme();
  const { session, signIn, busy, error } = useAuth();

  // Already signed in: go straight in.
  useEffect(() => {
    if (session) router.replace('/home');
  }, [session, router]);

  const login = async () => {
    if (await signIn()) router.replace('/home');
  };

  return (
    <Screen center>
      <View style={{ alignItems: 'center' }}>
        <Logo size={96} color={colors.accentSoft} ring={colors.accent} />
        <AppText variant="title" style={{ marginTop: 20, letterSpacing: 6 }}>
          WASL
        </AppText>
        <AppText variant="muted" style={{ marginBottom: 24 }}>
          Find your way back to calm.
        </AppText>
      </View>
      <QuranIdButton onPress={login} busy={busy} />
      {error ? (
        <AppText variant="small" style={{ marginBottom: 12 }}>
          {error}
        </AppText>
      ) : null}
      <Button label="Continue as guest" kind="glass" onPress={() => router.replace('/home')} />
      <AppText variant="small" style={{ marginTop: 8 }}>
        Guests can use everything except chat. Nothing is saved to an account.
      </AppText>
    </Screen>
  );
}
