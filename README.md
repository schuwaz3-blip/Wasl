# WASL

A mobile app (Android, iOS, and web) that helps Muslims reconnect with Allah when an emotional or physical state makes them feel distant. Pick how you feel, then choose a Quranic verse, a prophetic or scholar example, or an everyday example, each with simple steps to put it into action. A motherhood module supports pregnant and new mothers.

Built by **Tawakkal Tech** for Build Good.

**Try it:** web app at https://wasl-app-buildgood.netlify.app

## Features

- Sign in with Quran ID (Quran Foundation), or continue as a guest
- 13 feelings and 4 motherhood stages (pregnancy, delivery, postpartum, breastfeeding)
- Three guidance options per feeling, greyed out when content is not available yet
- Verse text and translation loaded live from the Quran Foundation API
- Detail page with tickable action steps and swipe between options
- Chat for mothers with the founder, in real time ("From a fellow mother. Not medical advice," with an emergency note)
- Founder-only screen to read and reply to mothers
- Push notifications on Android: the founder is notified of new messages, and the mother is notified of a reply
- Dark midnight-blue and gold theme with a starry sky, an ivory light mode, and no sounds

## One codebase, web and mobile

WASL is a single [Expo](https://expo.dev) (React Native + TypeScript) project. The same screens run on the web, Android, and iOS.

| Part | Where it lives | Runs on |
| --- | --- | --- |
| Screens and navigation | `app/` (Expo Router) | Web and mobile |
| UI components, theme | `src/components/`, `src/theme.tsx` | Web and mobile |
| Content (feelings, stages, examples) | `src/data/content.ts` | Web and mobile |
| Sign-in, Supabase client, verses | `src/lib/auth.tsx`, `src/lib/supabase.ts`, `src/lib/verse.ts` | Web and mobile |
| Push notifications | `src/lib/push.ts` | Mobile only |
| Sign-in return page | `app/auth.tsx` | Web (also forwards phone sign-ins back to the app) |
| Web hosting config | `netlify.toml`, `public/_redirects` | Web only |
| Android build config | `app.json`, `eas.json` | Mobile only |
| Backend (database, functions) | `supabase/` | Server |

## Backend (Supabase)

- `supabase/migrations/`: chat tables (`conversations`, `messages`) with row level security, the founder list (`admins`, keyed on the Quran ID user id), and push tokens with a trigger that calls the notify function.
- `supabase/functions/verse`: gets verse text and translation from the Quran Foundation Content API (falls back to the public Quran.com API).
- `supabase/functions/qf-auth`: completes Quran ID sign-in (OAuth with PKCE) and creates the Supabase session.
- `supabase/functions/notify`: sends Expo push notifications for new chat messages.

## Run it locally

Requirements: Node.js (LTS).

```bash
npm install
cp .env.example .env   # then fill in your values
```

### Web

```bash
npx expo start --web
```

Build and deploy the static site:

```bash
npx expo export --platform web
npx netlify-cli deploy --prod --dir dist
```

### Mobile (Android)

Development, with the Expo Go app on your phone:

```bash
npx expo start
```

Then scan the QR code. Push notifications need a real build:

```bash
npx eas-cli build -p android --profile preview
```

This makes an installable APK. Android push also needs a Firebase `google-services.json` in the project folder (not committed) and an FCM key uploaded to Expo.

## Environment variables

Copy `.env.example` to `.env`. Only public `EXPO_PUBLIC_` values go there. Never commit `.env`.

Server keys (Quran Foundation content client id and secret, the notify secret) live only in Supabase Edge Function secrets.

## Content note

Verse text and translations come from the Quran Foundation. The examples, narrations, and action steps were written for WASL and are marked `reviewed: false` in `src/data/content.ts` until a scholar reviews them. Rulings about prayer, fasting, or bleeding need scholar review.

## Project structure

```
app/              Screens (Expo Router)
  (tabs)/         Home, Chat, Me tabs
  admin/          Founder reply screens
src/theme.tsx     Colors, fonts, light/dark mode
src/components/   UI components (glass cards, sky, icons, chat)
src/lib/          Auth, Supabase, verses, push notifications
src/data/         Feelings, stages, and content
supabase/         Database migrations and Edge Functions
```
