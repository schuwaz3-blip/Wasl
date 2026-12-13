// WASL verse function.
// GET /functions/v1/verse?key=2:286  ->  { key, arabic, translation, source }
// Gets a Quran Foundation token with the content app's secret (kept only in
// Supabase secrets) and returns the verse text. Public, read-only.

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
};

const ENV = (Deno.env.get('QF_CONTENT_ENV') ?? 'production').toLowerCase();
const AUTH_BASE = ENV === 'prelive' ? 'https://prelive-oauth2.quran.foundation' : 'https://oauth2.quran.foundation';
const API_BASE = ENV === 'prelive' ? 'https://apis-prelive.quran.foundation' : 'https://apis.quran.foundation';
// 20 = Saheeh International (English).
const TRANSLATION_ID = Deno.env.get('QF_TRANSLATION_ID') ?? '20';

let cached: { token: string; expiresAt: number } | null = null;
const verseCache = new Map<string, unknown>();

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=86400' },
  });
}

async function getToken(force = false): Promise<string> {
  if (!force && cached && cached.expiresAt > Date.now() + 60_000) return cached.token;
  const id = Deno.env.get('QF_CLIENT_ID')?.trim();
  const secret = Deno.env.get('QF_CLIENT_SECRET')?.trim();
  if (!id || !secret) throw new Error('missing_secrets');
  // Try Basic auth first; some clients are set up for credentials in the body instead.
  let res = await fetch(`${AUTH_BASE}/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: 'Basic ' + btoa(`${id}:${secret}`),
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ grant_type: 'client_credentials', scope: 'content' }),
  });
  if (res.status === 401) {
    res = await fetch(`${AUTH_BASE}/oauth2/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ grant_type: 'client_credentials', scope: 'content', client_id: id, client_secret: secret }),
    });
  }
  if (!res.ok) {
    let detail = '';
    try {
      detail = String((await res.json())?.error ?? '');
    } catch {
      /* ignore */
    }
    throw new Error(`token_${res.status}${detail ? `_${detail}` : ''}`);
  }
  const data = await res.json();
  cached = { token: data.access_token, expiresAt: Date.now() + (data.expires_in ?? 3600) * 1000 };
  return cached.token;
}

function clean(html: string): string {
  return html
    .replace(/<sup[^>]*>.*?<\/sup>/gi, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchVerse(key: string, retry = true): Promise<Response> {
  const token = await getToken(!retry);
  const url = `${API_BASE}/content/api/v4/verses/by_key/${key}?fields=text_uthmani&translations=${TRANSLATION_ID}`;
  const res = await fetch(url, {
    headers: { 'x-auth-token': token, 'x-client-id': Deno.env.get('QF_CLIENT_ID')! },
  });
  if (res.status === 401 && retry) {
    cached = null;
    return fetchVerse(key, false);
  }
  return res;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });

  let key = new URL(req.url).searchParams.get('key') ?? '';
  if (!key && req.method === 'POST') {
    try {
      key = String((await req.json())?.key ?? '');
    } catch {
      /* ignore */
    }
  }
  if (!/^\d{1,3}:\d{1,3}$/.test(key)) return json({ error: 'bad_key' }, 400);

  if (verseCache.has(key)) return json(verseCache.get(key));

  const shape = (v: any) => ({
    key,
    arabic: v?.text_uthmani ?? null,
    translation: v?.translations?.[0]?.text ? clean(v.translations[0].text) : null,
    source: 'Quran Foundation',
  });

  let firstError = '';
  // 1. Quran Foundation Content API with our client credentials.
  try {
    const res = await fetchVerse(key);
    if (res.ok) {
      const body = shape((await res.json()).verse);
      if (body.arabic || body.translation) {
        verseCache.set(key, body);
        return json(body);
      }
      firstError = 'empty';
    } else firstError = `api_${res.status}`;
  } catch (e) {
    firstError = (e as Error).message;
  }

  // 2. Fallback: Quran Foundation's public Quran.com API (pre-live only has surahs 1 and 2).
  try {
    const res = await fetch(
      `https://api.quran.com/api/v4/verses/by_key/${key}?fields=text_uthmani&translations=${TRANSLATION_ID}`
    );
    if (res.ok) {
      const body = { ...shape((await res.json()).verse), source: 'Quran.com', note: firstError };
      if (body.arabic || body.translation) {
        verseCache.set(key, body);
        return json(body);
      }
    }
  } catch {
    /* fall through */
  }
  return json({ error: firstError || 'unavailable' }, 502);
});
