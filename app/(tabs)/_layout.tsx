import { StyleSheet, View } from 'react-native';
import { Tabs } from 'expo-router';
import { BlurView } from 'expo-blur';
import { useTheme, fonts } from '../../src/theme';
import { ChatIcon, HomeIcon, PersonIcon } from '../../src/components/icons';
import { TAB_BAR_BOTTOM } from '../../src/components/ui';

export default function TabsLayout() {
  const { colors, mode } = useTheme();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.highlight,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontSize: 12, fontFamily: fonts.bodyBold, marginTop: 2 },
        tabBarItemStyle: { justifyContent: 'center', paddingTop: 6 },
        tabBarStyle: {
          position: 'absolute',
          left: 24,
          right: 24,
          marginHorizontal: 'auto',
          maxWidth: 420,
          bottom: TAB_BAR_BOTTOM,
          height: 64,
          borderRadius: 32,
          overflow: 'hidden',
          borderTopWidth: 1,
          borderWidth: 1,
          borderColor: colors.glassBorder,
          borderTopColor: colors.glassBorder,
          backgroundColor: 'transparent',
          elevation: 0,
        },
        tabBarBackground: () => (
          <View style={StyleSheet.absoluteFill}>
            <BlurView intensity={60} tint={mode} style={StyleSheet.absoluteFill} />
            <View
              style={[
                StyleSheet.absoluteFill,
                { backgroundColor: mode === 'dark' ? 'rgba(11,27,77,0.55)' : 'rgba(255,255,255,0.7)' },
              ]}
            />
          </View>
        ),
      }}
    >
      <Tabs.Screen name="home" options={{ title: 'Home', tabBarIcon: ({ color }) => <HomeIcon color={String(color)} /> }} />
      <Tabs.Screen name="chat" options={{ title: 'Chat', tabBarIcon: ({ color }) => <ChatIcon color={String(color)} /> }} />
      <Tabs.Screen name="me" options={{ title: 'Me', tabBarIcon: ({ color }) => <PersonIcon color={String(color)} /> }} />
    </Tabs>
  );
}
