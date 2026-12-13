import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Platform } from 'react-native';
import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import * as Crypto from 'expo-crypto';
import type { Session } from '@supabase/supabase-js';
import { callFunction, hasSupabase, supabase } from './supabase';

WebBrowser.maybeCompleteAuthSession();

const QF_ENV = (process.env.EXPO_PUBLIC_QF_ENV ?? 'prelive').toLowerCase();
const QF_CLIENT_ID = process.env.EXPO_PUBLIC_QF_LOGIN_CLIENT_ID ?? '';
const AUTH_BASE = QF_ENV === 'production' ? 'https://oauth2.quran.foundation' : 'https://prelive-oauth2.quran.foundation';

const discovery: AuthSession.DiscoveryDocument = {
  authorizationEndpoint: `${AUTH_BASE}/oauth2/auth`,
  tokenEndpoint: `${AUTH_BASE}/oauth2/token`,
};

// Quran ID only accepts https return addresses for this client, so the phone app
// also returns to the website's /auth page, which hands the result back to the
// app through wasl://auth (see app/auth.tsx).
export const WEB_ORIGIN = process.env.EXPO_PUBLIC_WEB_URL ?? 'https://wasl-app-buildgood.netlify.app';
export const redirectUri =
  Platform.OS === 'web' ? AuthSession.makeRedirectUri({ path: 'auth' }) : `${WEB_ORIGIN}/auth`;
const APP_RETURN = 'wasl://auth';

interface AuthValue {
  session: Session | null;
  ready: boolean;
  name: string;
  /** The person's Quran ID number ("sub"). */
  qfSub: string;
  isAdmin: boolean;
  busy: boolean;
  error: string | null;
  signIn: () => Promise<boolean>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(!hasSupabase);
  const [isAdmin, setIsAdmin] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!hasSupabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  const qfSub = (session?.user.app_metadata?.qf_sub as string | undefined) ?? '';

  useEffect(() => {
    if (!session) {
      setIsAdmin(false);
      return;
    }
    // Older sessions may not carry the Quran ID number yet; refresh once to pick it up.
    if (!qfSub) {
      supabase.auth.refreshSession().catch(() => {});
      return;
    }
    supabase.rpc('is_admin').then(({ data }) => setIsAdmin(data === true));
  }, [session?.user.id, qfSub]);

  const signIn = useCallback(async () => {
    setError(null);
    if (!hasSupabase || !QF_CLIENT_ID) {
      setError('Sign in is not set up yet.');
      return false;
    }
    setBusy(true);
    try {
      const nonce = Crypto.randomUUID();
      const native = Platform.OS !== 'web';
      const state = (native ? 'native_' : 'web_') + Crypto.randomUUID().replace(/-/g, '');
      const request = new AuthSession.AuthRequest({
        clientId: QF_CLIENT_ID,
        redirectUri,
        responseType: AuthSession.ResponseType.Code,
        scopes: ['openid', 'offline_access', 'user'],
        usePKCE: true,
        state,
        extraParams: { nonce },
      });
      let code: string | undefined;
      if (native) {
        const url = await request.makeAuthUrlAsync(discovery);
        const res = await WebBrowser.openAuthSessionAsync(url, APP_RETURN);
        if (res.type !== 'success') return false;
        const q = new URL(res.url.replace(/^wasl:\/\/auth/, 'https://x/auth')).searchParams;
        if (q.get('state') !== state || q.get('error') || !q.get('code')) {
          setError('Sign in did not finish. Please try again.');
          return false;
        }
        code = q.get('code')!;
      } else {
        const result = await request.promptAsync(discovery);
        if (result.type !== 'success') {
          if (result.type === 'error') setError('Sign in did not finish. Please try again.');
          return false;
        }
        code = result.params.code;
      }
      const tokens = await callFunction<{ access_token: string; refresh_token: string }>('qf-auth', {
        method: 'POST',
        body: JSON.stringify({
          code,
          code_verifier: request.codeVerifier,
          redirect_uri: redirectUri,
          nonce,
        }),
      });
      const { error: e } = await supabase.auth.setSession(tokens);
      if (e) throw e;
      return true;
    } catch {
      setError('Sign in did not work. Please try again in a moment.');
      return false;
    } finally {
      setBusy(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
  }, []);

  const name = (session?.user.user_metadata?.name as string | undefined) ?? '';

  const value = useMemo(
    () => ({ session, ready, name, qfSub, isAdmin, busy, error, signIn, signOut }),
    [session, ready, name, qfSub, isAdmin, busy, error, signIn, signOut]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

export const isWeb = Platform.OS === 'web';
