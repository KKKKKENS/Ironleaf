# Ironleaf 铁叶

<img src="assets/images/icon.png" width="96" alt="Ironleaf icon">

**A workout planner for beginners, at home or at the gym. It builds your plan, tells you what to lift every time, and explains why.**

> [!TIP]
> **🚀 调用大模型推荐使用 [星桥 AI](https://thexingqiaoai.com/) 的 API** 👉 **[thexingqiaoai.com](https://thexingqiaoai.com/)**

给新手的训练计划 App：在家或健身房都能用，帮你排计划，每次告诉你练多重，并说明为什么。

Website: [ironleaf.thexingqiaoai.com](https://ironleaf.thexingqiaoai.com) · Coming to the App Store and Google Play.

## Why another workout app

Most planners are built for people who already know what a "5×5" or an "RPE 8" is. Ironleaf is for everyone else:

- **Five questions, one plan.** Goal, experience, equipment, days per week, minutes. Bodyweight-only plans are first-class, not an afterthought.
- **A rotation, not a calendar.** Missed Tuesday? Nothing is "behind": your next workout simply waits for you.
- **Every number is explained.** "You hit the top of the range last time, so the weight goes up a step." "It felt hard, so we keep the same target."
- **Easy / Just right / Hard.** Three faces instead of RPE scales; "hard" never adds weight.
- **"I can't do this one."** No equipment, too hard, or uncomfortable: swap to another move for the same muscles, and the plan remembers.
- **Your data stays on your phone.** No account. Export everything as JSON.
- English and Simplified Chinese from day one; kg and lb.

## Status

Version 0.1, the first working build:

| Done | Not yet |
|---|---|
| Onboarding → generated plan (full body A/B/C, or upper/lower for 4+ days) | Real ads (AdMob) and "Remove ads" purchase (RevenueCat): interfaces are in `src/monetization`, wiring needs the owner's accounts |
| Today screen with targets and reasons | Own exercise animations (photos from free-exercise-db for now) |
| Workout logging, rest timer, effort, swap | Cloud backup, Apple Health / Health Connect |
| Progression engine (double progression, bodyweight → harder variant, holds) | Store listing and screenshots |
| History, weekly streak, bests, exercise library (50 exercises) | Traditional Chinese and more languages |
| Settings: units, language, rebuild plan, export, delete | |
| App icon, adaptive Android icon, splash | |

## Run it

Requires Node 20 or newer.

```bash
npm install
npm test            # planner, progression and history unit tests
npm run typecheck
npx expo start      # press w for web, or scan the QR code with Expo Go
```

Store builds use EAS (`npx eas-cli@latest build`), which builds iOS in the cloud, so no Mac is needed.

## How it is built

- Expo SDK 58, Expo Router, TypeScript. Routes in `src/app/`.
- `src/core/` is plain TypeScript with no React Native imports: the exercise catalog, the planner, progression and history. All decisions about what you lift live here, with tests beside them.
- State is one JSON document, kept in SQLite on phones (`expo-sqlite/kv-store`) and in localStorage on web.
- `src/i18n/strings.ts` holds every UI string in English and Chinese.

## Website

`site/` builds the small website (home, support, privacy, terms in English and Chinese) with plain Node: `IRONLEAF_EMAIL=you@example.com node site/build.mjs` writes `site/public`. The design kit it uses (`site/assets`) is not included in this repository; the text lives in `site/build.mjs` and `site/content.mjs`.

## Monetization rules

When AdMob and RevenueCat are wired in, these stay true:

- no ads during a workout; a banner on Today and Progress, at most one interstitial after a finished workout;
- non-personalised ads only, and no workout or body data is ever passed to an ad network;
- consent forms (Google UMP / Apple ATT) where required;
- one purchase removes all ads.

## Disclaimer

Ironleaf gives general training suggestions, not medical advice.

## License

Apache-2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE).
