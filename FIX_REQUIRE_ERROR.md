# Fix "Property 'require' doesn't exist" Error

## The Problem
This error occurs because the project is set up as bare React Native but trying to use Expo Go, which expects an Expo-managed structure.

## Solution Applied

I've made the following changes:

1. **Updated `index.js`** - Changed from `AppRegistry` to `registerRootComponent` (Expo's way)
2. **Updated `package.json`** - Changed main entry to `expo/AppEntry.js`
3. **Updated `babel.config.js`** - Changed to use `babel-preset-expo`
4. **Created `app.config.js`** - Expo configuration file

## Next Steps

### Step 1: Install Expo Babel Preset
```bash
npm install --save-dev babel-preset-expo --legacy-peer-deps
```

### Step 2: Clear Cache and Restart
```bash
# Clear all caches
npx expo start --clear

# Or if that doesn't work:
rm -rf node_modules .expo
npm install --legacy-peer-deps
npx expo start --clear
```

### Step 3: Scan QR Code Again
After restarting, scan the new QR code with Expo Go.

## If Still Not Working

Try using Expo Dev Client instead of Expo Go:

```bash
npm install expo-dev-client --legacy-peer-deps
npx expo prebuild
npx expo run:android
```

This creates a development build that works better with bare React Native projects.

## Alternative: Use Development Build

For a project with native dependencies (like react-native-maps, vector-icons), you might need a development build:

```bash
# Install dev client
npm install expo-dev-client --legacy-peer-deps

# Prebuild native code
npx expo prebuild

# Run on Android
npx expo run:android
```

This builds a custom development client that includes all your native dependencies.







