# Wasl
# WASL

A mobile app (Android, iOS, and web) that helps Muslims reconnect with Allah when an emotional or physical state makes them feel distant. Pick how you feel, then choose a Quranic verse, a prophetic or scholar example, or an everyday example, each with simple steps to put it into action. A motherhood module supports pregnant and new mothers.

Built by **Tawakkal Tech** for Build Good.

## Features

- Welcome screen with sign up, log in, and guest access
- 13 emotional states and 4 motherhood stages
- Three guidance options per state, greyed out when content is not available yet
- Detail page with a swipe between options
- Light and dark mode, glass design, no sounds
- Chat support (local only for now; Supabase connection comes next)

## Tech stack

React Native with Expo (TypeScript), Expo Router, expo-blur, expo-linear-gradient. Planned: Supabase for sign in, database, and chat.

## Run it locally

Requirements: Node.js (LTS) and Git.

```bash
npm install
npx expo start
```

Then press `w` for the browser, or scan the QR code with the Expo Go app on your phone.

## Build the web version

```bash
npx expo export --platform web
```

The output is in the `dist` folder and can be hosted on Vercel, Netlify, or GitHub Pages.

## Environment variables

Copy `.env.example` to `.env` and fill in your Supabase values. Never commit `.env`.

## Content note

All verses, narrations, and examples are sample content and must be reviewed by a knowledgeable person before release (`reviewed: false` in `src/data/content.ts`).

## Project structure

```
app/            Screens (Expo Router)
src/theme.tsx   Colors and light/dark mode
src/components  Glass UI components
src/data        Feelings, stages, and content
```
