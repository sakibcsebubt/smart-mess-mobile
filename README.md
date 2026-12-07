# Smart Mess: Mobile

Android and iOS app for the mess owner and members. Expo (React Native), TypeScript, Expo Router.

It uses the same API as the web app: [smart-mess-backend](https://github.com/sakibcsebubt/smart-mess-backend). The web app is in [smart-mess-frontend](https://github.com/sakibcsebubt/smart-mess-frontend).

## Run

You need Node.js 24 and a running API.

```
npm install
npx expo start
```

Copy `.env.example` to `.env` and enter your computer's network address, because a phone cannot reach `localhost` on your computer. You can also type the server address on the sign-in screen.

## Test APK

The *Android APK* workflow builds `smart-mess.apk` on every change to `main` and starts it in an emulator. Download it from the run's artifacts. It is signed with a debug key, so it is for testing only.

## Store builds

These use your own Expo, Google and Apple accounts:

```
npx eas-cli login
npx eas-cli build --platform android --profile production
npx eas-cli build --platform ios --profile production
```

Set `EXPO_PUBLIC_API_URL` to your HTTPS API address and leave `ALLOW_HTTP` unset. Change `com.smartmess.app` in `app.config.ts` to an identifier you own before the first upload. iOS builds need a paid Apple Developer account.

## Change it

- `app/`: screens. `src/`: shared parts, API client, session.
- `src/types.ts` and `src/format.ts` come from the frontend. Update them there, then run `npm run sync-types`.
