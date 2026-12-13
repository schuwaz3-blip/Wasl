import { View } from 'react-native';
import { useTheme } from '../theme';
import { AppText } from './ui';

export function EmergencyNote() {
  const { colors } = useTheme();
  return (
    <View
      style={{
        marginTop: 18,
        borderWidth: 1,
        borderColor: colors.accent,
        borderRadius: 18,
        padding: 16,
        backgroundColor: 'rgba(212,175,55,0.06)',
      }}
    >
      <AppText variant="label" style={{ color: colors.accent, marginBottom: 6 }}>
        If you need urgent help
      </AppText>
      <AppText variant="muted">
        If you or your baby are in danger, call your local emergency number now (911 in the US and Canada, 999 in the
        UK, 112 in Europe). If you have thoughts of harming yourself, please contact a crisis line or a doctor today.
      </AppText>
    </View>
  );
}
