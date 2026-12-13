# WASL: handoff for Claude Code (read this first)

## Who and what
The founder is building **WASL**, a mobile app (Android, iOS, and web) for Build Good, working alone and without a technical background. Claude Code writes and runs everything. Explain each step in plain, simple language, and ask before anything risky.

WASL helps Muslims who feel distant from Allah because of an emotional or physical state. The person picks a feeling, then chooses one of three options: a Quranic verse, a prophetic or scholar example, or an everyday example. Each option includes simple steps to put it into action. Options with no content are greyed out. A motherhood module covers pregnancy, delivery, postpartum, and breastfeeding, with a chat support option.

## Deadline
Saturday, December 12, 2026. Today is Thursday, December 10.

## Setup status
- Done: Quran Foundation developer account with two apps (**WASL** for the Content API, **WASL Login** for Quran ID sign in), Supabase project with its URL and publishable key, Expo account, Netlify account.
- Computer: Windows PC with Node.js. Git is optional, because the code does not need to be shown to judges.
- Starter code: `wasl-starter.zip` (Expo, TypeScript, Expo Router, glass UI, sample content, every screen working in local mode).
- Open items:
  - Some Quran Foundation permissions are already granted on prelive. Production approval may take up to a day.
  - The `wasl://auth` redirect address could not be saved on WASL Login yet.
  - Check in the console that the WASL (content) app is a **Backend/server** type with a client secret. If it is Browser/mobile, create a new Backend/server app.

## Secrets
They live only in a `.env` file in the project folder. Never print them, commit them, or ask the founder to paste them in chat.

Names to use:
- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY` (holds the publishable key)
- `EXPO_PUBLIC_QF_LOGIN_CLIENT_ID`
- `EXPO_PUBLIC_QF_ENV=prelive`

The content app's `QF_CLIENT_ID` and `QF_CLIENT_SECRET` go in Supabase function secrets only, never in the app.

## 3 day plan
1. **Thursday Dec 10, foundation:** unzip the starter, run `npm install` and `npx expo start`, and confirm it opens in the browser and on a phone. Create `.env` and `.env.example`. Create the Supabase tables for chat with row level security. Build a Supabase Edge Function that gets a Quran Foundation token and returns verse text by verse key, and connect the detail screen to it, keeping the bundled text as a fallback.
2. **Friday Dec 11, login and chat:** add Quran ID sign in (Authorization Code with PKCE, using the WASL Login app). Guests use the app locally without an account. Add chat for mothers with Supabase realtime (sign in required) and a simple reply screen for the founder. Fill in sample content for all 13 feelings and 4 motherhood stages, flagged `reviewed: false`. Add the emergency line and disclaimers.
3. **Saturday Dec 12, publish:** polish and test on a phone and in the browser. Run `npx expo export --platform web` and deploy to Netlify, then add the public https address to the WASL Login redirect addresses. Build the Android APK with EAS. Hand the founder the public web link and the APK link.

**Cut first if time runs short:** favorites, push notifications, extra polish.

## Rules
- Keep the design from the starter: glass look, teal, emerald and gold, dark and light mode, no sounds, few buttons, short simple titles.
- Never invent Quran verses or hadith. Verse text comes from the API or the reviewed list. Rulings about prayer, fasting, or bleeding need scholar review.
- Chat is labeled "From a fellow mother. Not medical advice," with an emergency note. Do not present the founder as a professional counselor.
- Keep the Quran ID sign in button consistent with the Quran Foundation branding kit.

## The 13 feelings
Sad, Angry, Grief, Happy, Belittled, Humiliated, Needing validation, Depressed, Anxiety, Oppressed, Excusing those who wrong me, Apathetic, Triggered by sexual content.

## The 4 motherhood stages
Pregnancy, Delivery, Postpartum, Breastfeeding.

## Full plan
The complete solution draft (scope, features, flow, design, risks) is in the founder's Claude doc: https://claude.ai/artifact/JQmp3JECerBA7eVBoFbnkU
