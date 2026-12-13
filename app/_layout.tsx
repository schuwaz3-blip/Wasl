import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { PlayfairDisplay_600SemiBold } from '@expo-google-fonts/playfair-display';
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold } from '@expo-google-fonts/inter';
import { View } from 'react-native';
import { ThemeProvider, useTheme } from '../src/theme';
import { AuthProvider, useAuth } from '../src/lib/auth';
import { usePushNotifications } from '../src/lib/push';

function Navigator() {
  const { mode, colors } = useTheme();
  const { session } = useAuth();
  usePushNotifications(session?.user.id);
  return (
    <>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: colors.bg1 },
        }}
      />
    </>
  );
}

export default function RootLayout() {
  const [loaded, failed] = useFonts({
    PlayfairDisplay_600SemiBold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });
  // Wait briefly for fonts; if they fail, the system fonts are used.
  if (!loaded && !failed) return <View style={{ flex: 1, backgroundColor: '#050A1A' }} />;
  return (
    <ThemeProvider>
      <AuthProvider>
        <Navigator />
      </AuthProvider>
    </ThemeProvider>
  );
}
