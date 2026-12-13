import { useLocalSearchParams } from 'expo-router';
import { AppText, BackButton, Screen } from '../../src/components/ui';
import { ChatThread } from '../../src/components/ChatThread';
import { useAuth } from '../../src/lib/auth';

export default function AdminThread() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { isAdmin } = useAuth();
  return (
    <Screen>
      <BackButton />
      <AppText variant="heading">Reply</AppText>
      <AppText variant="muted" style={{ marginBottom: 16 }}>
        She sees your words as from a fellow mother. Not medical advice.
      </AppText>
      {isAdmin && id ? <ChatThread conversationId={id} asAdmin /> : <AppText variant="muted">Not available.</AppText>}
    </Screen>
  );
}
