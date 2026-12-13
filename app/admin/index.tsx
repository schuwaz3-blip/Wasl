import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { AppText, BackButton, GlassCard, Screen } from '../../src/components/ui';
import { useAuth } from '../../src/lib/auth';
import { supabase } from '../../src/lib/supabase';
import { useTheme } from '../../src/theme';

type Conv = { id: string; display_name: string | null; last_message_at: string };

function when(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export default function AdminList() {
  const router = useRouter();
  const { colors } = useTheme();
  const { isAdmin, session } = useAuth();
  const [convs, setConvs] = useState<Conv[] | null>(null);

  const load = useCallback(async () => {
    const { data } = await supabase
      .from('conversations')
      .select('id, display_name, last_message_at')
      .neq('user_id', session?.user.id ?? '')
      .order('last_message_at', { ascending: false })
      .limit(100);
    setConvs((data as Conv[]) ?? []);
  }, [session?.user.id]);

  useEffect(() => {
    if (!isAdmin) return;
    load();
    // Refresh the list when any new message arrives.
    const channel = supabase
      .channel('admin-inbox')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, () => load())
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [isAdmin, load]);

  return (
    <Screen>
      <BackButton />
      <AppText variant="heading">Mothers’ chats</AppText>
      <AppText variant="muted" style={{ marginBottom: 18 }}>
        Newest first. Reply as a fellow mother, not as a professional.
      </AppText>
      {!isAdmin ? (
        <AppText variant="muted">This page is only for the WASL team.</AppText>
      ) : !convs ? (
        <ActivityIndicator color={colors.highlight} />
      ) : convs.length === 0 ? (
        <AppText variant="muted">No chats yet.</AppText>
      ) : (
        convs.map((c) => (
          <GlassCard key={c.id} onPress={() => router.push(`/admin/${c.id}`)}>
            <AppText variant="cardTitle">{c.display_name || 'A mother'}</AppText>
            <AppText variant="muted">Last message {when(c.last_message_at)}</AppText>
          </GlassCard>
        ))
      )}
    </Screen>
  );
}
