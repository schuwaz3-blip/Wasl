import { useEffect, useState } from 'react';
import { ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { AppText, GlassCard, Screen } from '../../src/components/ui';
import { ChatThread } from '../../src/components/ChatThread';
import { EmergencyNote } from '../../src/components/Emergency';
import { QuranIdButton } from '../../src/components/QuranIdButton';
import { useAuth } from '../../src/lib/auth';
import { supabase } from '../../src/lib/supabase';
import { useTheme } from '../../src/theme';

export default function Chat() {
  const router = useRouter();
  const { colors } = useTheme();
  const { session, name, isAdmin, signIn, busy, error } = useAuth();
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState(false);

  // Find this user's conversation, or start one.
  useEffect(() => {
    const uid = session?.user.id;
    setConversationId(null);
    setLoadError(false);
    if (!uid) return;
    (async () => {
      const found = await supabase.from('conversations').select('id').eq('user_id', uid).maybeSingle();
      if (found.data) return setConversationId(found.data.id);
      const made = await supabase
        .from('conversations')
        .insert({ user_id: uid, display_name: name || null })
        .select('id')
        .single();
      if (made.data) setConversationId(made.data.id);
      else setLoadError(true);
    })();
  }, [session?.user.id, name]);

  return (
    <Screen tabs>
      <AppText variant="heading">Support</AppText>
      <AppText variant="muted" style={{ marginBottom: 16 }}>
        From a fellow mother. Not medical advice.
      </AppText>

      {isAdmin ? (
        <GlassCard onPress={() => router.push('/admin')}>
          <AppText variant="cardTitle">Reply to mothers</AppText>
          <AppText variant="muted">See all chats</AppText>
        </GlassCard>
      ) : null}

      {!session ? (
        <GlassCard>
          <AppText variant="cardTitle">Sign in to chat</AppText>
          <AppText variant="muted">
            Chat is private between you and a fellow mother. Sign in so your messages stay with you.
          </AppText>
          <QuranIdButton onPress={signIn} busy={busy} />
          {error ? <AppText variant="small">{error}</AppText> : null}
        </GlassCard>
      ) : conversationId ? (
        <ChatThread conversationId={conversationId} />
      ) : loadError ? (
        <AppText variant="muted">Chat could not load. Please try again later.</AppText>
      ) : (
        <ActivityIndicator color={colors.highlight} style={{ marginVertical: 24 }} />
      )}

      <EmergencyNote />
    </Screen>
  );
}
