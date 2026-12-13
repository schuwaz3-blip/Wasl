import { useEffect, useState } from 'react';
import { ActivityIndicator, Linking, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { AppText, Button, Screen } from '../src/components/ui';
import { useTheme } from '../src/theme';

// Quran ID sends people back here after sign in.
// - Website: this page is the sign-in popup; it hands the result to the site and closes.
// - Phone app: the sign-in ran in a browser tab; this page sends the result back to the app.
export default function AuthReturn() {
  const router = useRouter();
  const { colors } = useTheme();
  const [appLink, setAppLink] = useState<string | null>(null);

  useEffect(() => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const search = window.location.search;
      const state = new URLSearchParams(search).get('state') ?? '';
      if (state.startsWith('native_')) {
        const link = `wasl://auth${search}`;
        setAppLink(link);
        window.location.href = link;
        return;
      }
    }
    const done = WebBrowser.maybeCompleteAuthSession();
    if (done.type !== 'success') {
      const t = setTimeout(() => router.replace('/home'), 600);
      return () => clearTimeout(t);
    }
  }, [router]);

  return (
    <Screen>
      <ActivityIndicator color={colors.highlight} style={{ marginTop: 120 }} />
      <AppText variant="muted" style={{ textAlign: 'center', marginTop: 16, marginBottom: 24 }}>
        Signing you in…
      </AppText>
      {appLink ? <Button label="Return to the WASL app" onPress={() => Linking.openURL(appLink)} /> : null}
    </Screen>
  );
}
