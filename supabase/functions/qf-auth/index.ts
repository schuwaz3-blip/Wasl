// WASL Quran ID sign in.
// POST { code, code_verifier, redirect_uri, nonce }  ->  { access_token, refresh_token, name }
// 1. Exchanges the Quran ID authorization code (PKCE) with Quran Foundation.
// 2. Reads the user's stable id ("sub") from the ID token.
// 3. Finds or creates a matching Supabase user and returns a Supabase session,
//    so chat can use row level security.

import { createClient } from 'npm:@supabase/supabase-js@2';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const ENV = (Deno.env.get('QF_LOGIN_ENV') ?? 'prelive').toLowerCase();
const AUTH_BASE = ENV === 'production' ? 'https://oauth2.quran.foundation' : 'https://prelive-oauth2.quran.foundation';

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json' },
  });
}

function decodeJwt(token: string): Record<string, unknown> {
  const part = token.split('.')[1] ?? '';
  const b64 = part.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(part.length / 4) * 4, '=');
  return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))));
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'method' }, 405);

  let input: { code?: string; code_verifier?: string; redirect_uri?: string; nonce?: string };
  try {
    input = await req.json();
  } catch {
    return json({ error: 'bad_json' }, 400);
  }
  const { code, code_verifier, redirect_uri, nonce } = input;
  if (!code || !code_verifier || !redirect_uri) return json({ error: 'missing_fields' }, 400);

  const clientId = Deno.env.get('QF_LOGIN_CLIENT_ID');
  const clientSecret = Deno.env.get('QF_LOGIN_CLIENT_SECRET');
  if (!clientId) return json({ error: 'missing_client_id' }, 500);

  // 1. Code exchange. Confidential apps use Basic auth; public apps send client_id only.
  const form = new URLSearchParams({ grant_type: 'authorization_code', code, redirect_uri, code_verifier });
  const headers: Record<string, string> = { 'Content-Type': 'application/x-www-form-urlencoded' };
  if (clientSecret) headers.Authorization = 'Basic ' + btoa(`${clientId}:${clientSecret}`);
  else form.set('client_id', clientId);

  const tokenRes = await fetch(`${AUTH_BASE}/oauth2/token`, { method: 'POST', headers, body: form });
  if (!tokenRes.ok) {
    let detail = '';
    try {
      detail = (await tokenRes.json())?.error ?? '';
    } catch {
      /* ignore */
    }
    return json({ error: 'exchange_failed', status: tokenRes.status, detail }, 401);
  }
  const tokens = await tokenRes.json();
  if (!tokens.id_token) return json({ error: 'no_id_token' }, 401);

  // 2. The ID token came straight from Quran Foundation over TLS; check its claims.
  const claims = decodeJwt(tokens.id_token);
  const aud = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
  if (!aud.includes(clientId)) return json({ error: 'bad_audience' }, 401);
  if (nonce && claims.nonce && claims.nonce !== nonce) return json({ error: 'bad_nonce' }, 401);
  if (typeof claims.exp === 'number' && claims.exp * 1000 < Date.now()) return json({ error: 'expired' }, 401);
  const sub = String(claims.sub ?? '');
  if (!sub) return json({ error: 'no_sub' }, 401);
  const name = [claims.first_name, claims.last_name].filter(Boolean).join(' ').trim() || 'Sister';

  // 3. Find or create the Supabase user for this Quran ID, then make a session.
  const url = Deno.env.get('SUPABASE_URL')!;
  const admin = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const email = `qf-${sub.replace(/[^a-zA-Z0-9_-]/g, '')}@quranid.example.com`;

  // app_metadata can only be set here (server side), so the founder check can trust it.
  const appMeta = { provider_qf: 'quran_id', qf_sub: sub };
  const created = await admin.auth.admin.createUser({
    email,
    email_confirm: true,
    user_metadata: { name },
    app_metadata: appMeta,
  });
  if (created.error && !/already|exists|registered/i.test(created.error.message)) {
    return json({ error: 'user_create_failed' }, 500);
  }

  const link = await admin.auth.admin.generateLink({ type: 'magiclink', email });
  const hashed = link.data?.properties?.hashed_token;
  if (link.error || !hashed) return json({ error: 'link_failed' }, 500);
  if (created.error && link.data?.user?.id) {
    await admin.auth.admin.updateUserById(link.data.user.id, { app_metadata: appMeta, user_metadata: { name } });
  }

  const anon = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const verified = await anon.auth.verifyOtp({ token_hash: hashed, type: 'magiclink' });
  const session = verified.data?.session;
  if (verified.error || !session) return json({ error: 'session_failed' }, 500);

  return json({ access_token: session.access_token, refresh_token: session.refresh_token, name });
});
