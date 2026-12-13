import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, Text, TextInput, View } from 'react-native';
import { supabase } from '../lib/supabase';
import { useTheme } from '../theme';
import { AppText, GlassCard } from './ui';

type Row = { id: number; body: string; from_admin: boolean; created_at: string };

/** Messages of one conversation, live. `asAdmin` = the founder's reply view. */
export function ChatThread({ conversationId, asAdmin }: { conversationId: string; asAdmin?: boolean }) {
  const { colors } = useTheme();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const seen = useRef(new Set<number>());

  useEffect(() => {
    let alive = true;
    seen.current = new Set();
    const add = (list: Row[]) =>
      setRows((prev) => {
        const next = [...(prev ?? [])];
        for (const r of list) {
          if (seen.current.has(r.id)) continue;
          seen.current.add(r.id);
          next.push(r);
        }
        return next.sort((a, b) => a.id - b.id);
      });

    supabase
      .from('messages')
      .select('id, body, from_admin, created_at')
      .eq('conversation_id', conversationId)
      .order('id')
      .limit(200)
      .then(({ data }) => {
        if (!alive) return;
        setRows([]);
        add((data as Row[]) ?? []);
      });

    const channel = supabase
      .channel(`messages:${conversationId}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'messages', filter: `conversation_id=eq.${conversationId}` },
        (payload) => add([payload.new as Row])
      )
      .subscribe();

    return () => {
      alive = false;
      supabase.removeChannel(channel);
    };
  }, [conversationId]);

  const send = async () => {
    const body = draft.trim();
    if (!body || sending) return;
    setSending(true);
    setFailed(false);
    const { data, error } = await supabase
      .from('messages')
      .insert({ conversation_id: conversationId, body, from_admin: !!asAdmin })
      .select('id, body, from_admin, created_at')
      .single();
    setSending(false);
    if (error || !data) {
      setFailed(true);
      return;
    }
    setDraft('');
    if (!seen.current.has(data.id)) {
      seen.current.add(data.id);
      setRows((prev) => [...(prev ?? []), data as Row].sort((a, b) => a.id - b.id));
    }
  };

  if (!rows) return <ActivityIndicator color={colors.highlight} style={{ marginVertical: 24 }} />;

  return (
    <View>
      {rows.length === 0 ? (
        <AppText variant="muted" style={{ marginBottom: 12 }}>
          {asAdmin ? 'No messages yet.' : 'Say salaam. A fellow mother will reply when she can.'}
        </AppText>
      ) : null}
      {rows.map((m) => {
        const mine = asAdmin ? m.from_admin : !m.from_admin;
        return mine ? (
          <View
            key={m.id}
            style={{
              alignSelf: 'flex-end',
              maxWidth: '82%',
              backgroundColor: colors.primary,
              borderRadius: 20,
              paddingVertical: 11,
              paddingHorizontal: 15,
              marginBottom: 10,
            }}
          >
            <Text style={{ color: colors.onPrimary, fontSize: 16 }}>{m.body}</Text>
          </View>
        ) : (
          <View key={m.id} style={{ maxWidth: '82%' }}>
            <GlassCard style={{ marginBottom: 10 }}>
              <AppText>{m.body}</AppText>
            </GlassCard>
          </View>
        );
      })}
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          onSubmitEditing={send}
          maxLength={2000}
          placeholder="Write a message"
          placeholderTextColor={colors.muted}
          style={{
            flex: 1,
            borderRadius: 999,
            borderWidth: 1,
            borderColor: colors.glassBorder,
            backgroundColor: colors.glass,
            color: colors.text,
            paddingHorizontal: 18,
            paddingVertical: 12,
            fontSize: 16,
          }}
        />
        <Pressable
          onPress={send}
          disabled={sending}
          style={{
            backgroundColor: colors.primary,
            borderRadius: 999,
            paddingHorizontal: 20,
            justifyContent: 'center',
            opacity: sending ? 0.6 : 1,
          }}
        >
          <Text style={{ color: colors.onPrimary, fontWeight: '600' }}>Send</Text>
        </Pressable>
      </View>
      {failed ? (
        <AppText variant="small" style={{ marginTop: 8 }}>
          Message not sent. Please try again.
        </AppText>
      ) : null}
    </View>
  );
}
