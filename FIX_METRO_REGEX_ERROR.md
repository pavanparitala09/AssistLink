# Fix Metro Regex Error

## The Problem

When running `npm start`, you're getting:
```
error Invalid regular expression: /(\.expo[\\\]types)|((\\__tests__\\.*)$)/: Unterminated character class.
```

This happens because:
1. You're using `react-native start` (bare React Native) but the project is configured for Expo
2. The Metro config needs to use `@expo/metro-config` directly

## Solution Applied

1. **Updated `package.json` scripts** - Changed `start` to use `expo start` instead of `react-native start`
2. **Updated `metro.config.js`** - Changed from `expo/metro-config` to `@expo/metro-config`

## Next Steps

### Use Expo Start Command

Instead of `npm start`, use:

```bash
npx expo start
```

Or with cache clearing:

```bash
npx expo start --clear
```

### Why This Happens

- `npm start` was running `react-native start` (bare React Native)
- But your project is configured for Expo
- Expo's metro config has different requirements
- Using `expo start` ensures the correct Metro bundler is used

## Quick Fix

Just run:
```bash
npx expo start --clear
```

Then scan the QR code with Expo Go!

