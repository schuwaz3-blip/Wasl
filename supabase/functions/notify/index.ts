// WASL notify function. Called by a database trigger when a chat message is saved.
// - A mother writes  -> notify every founder's phone.
// - A founder replies -> notify that mother's phone.
// Sends through the Expo push service. Message text is not included, only a short alert.

import { createClient } from 'npm:@supabase/supabase-js@2';

Deno.serve(async (req) => {
  const secret = Deno.env.get('NOTIFY_SECRET');
  if (!secret || req.headers.get('x-notify-secret') !== secret) {
    return new Response('forbidden', { status: 403 });
  }

  let messageId: number | undefined;
  try {
    messageId = Number((await req.json())?.message_id);
  } catch {
    /* ignore */
  }
  if (!messageId) return new Response('bad request', { status: 400 });

  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data: msg } = await db
    .from('messages')
    .select('id, from_admin, conversation_id, conversations(user_id, display_name)')
    .eq('id', messageId)
    .single();
  if (!msg) return new Response('not found', { status: 404 });

  const conv = (msg as any).conversations as { user_id: string; display_name: string | null };
  let userIds: string[] = [];
  let title = '';
  let body = '';
  let url = '';

  if (msg.from_admin) {
    userIds = [conv.user_id];
    title = 'WASL';
    body = 'You have a new reply from a fellow mother.';
    url = '/chat';
  } else {
    // Founders are listed by Quran ID number; find their accounts.
    const { data: admins } = await db.from('admins').select('qf_sub');
    const subs = new Set((admins ?? []).map((a: { qf_sub: string }) => a.qf_sub));
    if (subs.size) {
      const { data: list } = await db.auth.admin.listUsers({ perPage: 1000 });
      userIds = (list?.users ?? [])
        .filter((u) => subs.has(String(u.app_metadata?.qf_sub ?? '')))
        .map((u) => u.id);
    }
    title = 'New message on WASL';
    body = `${conv.display_name || 'A mother'} sent a message.`;
    url = `/admin/${msg.conversation_id}`;
  }

  if (!userIds.length) return new Response('no recipients', { status: 200 });

  const { data: tokens } = await db.from('push_tokens').select('token').in('user_id', userIds);
  const to = (tokens ?? []).map((t: { token: string }) => t.token);
  if (!to.length) return new Response('no devices', { status: 200 });

  const res = await fetch('https://exp.host/--/api/v2/push/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(to.map((t) => ({ to: t, title, body, sound: null, data: { url } }))),
  });
  const out = await res.json().catch(() => ({}));

  // Forget devices that no longer accept notifications.
  const results = (out as { data?: { status: string; details?: { error?: string } }[] }).data ?? [];
  const dead = to.filter((_, i) => results[i]?.details?.error === 'DeviceNotRegistered');
  if (dead.length) await db.from('push_tokens').delete().in('token', dead);

  return new Response('ok', { status: 200 });
});
