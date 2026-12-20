# Bivrotha React Native quickstart

A minimal Expo app that collects analytics with `@bivrotha/react-native` only after the person agrees.

## What it shows

1. **Consent first.** Nothing is stored or sent until `setConsent(["analytics"])`; declining drops what was held.
2. **Track.** `cta_clicked` on the button; `app_opened` and `app_backgrounded` come from `attachLifecycle`.
3. **Config plugin.** `app.json` lists the plugin, which adds the privacy manifest entries and exposes the key.

It has no router; the file-router version is the [Expo quickstart](https://github.com/bivrotha-dev/bivrotha-expo-quickstart).

## Run

```sh
npm install
# put your property's public key (bvp_...) in App.tsx and app.json, and add the `native` origin to the property
npx expo start
```

Open it in Expo Go: the package has no native code. CI type-checks the app and bundles it with Metro and Hermes for iOS and Android.
