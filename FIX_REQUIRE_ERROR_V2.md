# Fix "Property 'require' doesn't exist" Error - Updated Solution

## The Problem
The error `[runtime not ready]: ReferenceError: Property 'require' doesn't exist` occurs because:
1. Metro config is using `@react-native/metro-config` instead of Expo's metro config
2. There might be a leftover `src/main.jsx` file from the web app that's interfering

## Solution Applied

### 1. Updated `metro.config.js`
Changed from `@react-native/metro-config` to `expo/metro-config` which is the correct config for Expo projects.

### 2. Remove or Ignore `src/main.jsx`
This file is for web apps (ReactDOM) and shouldn't be used in React Native. It won't cause issues if it's not imported, but you can delete it if you want.

## Next Steps

### Step 1: Clear All Caches
```bash
# Stop the current server (Ctrl+C)
npx expo start --clear
```

### Step 2: If Still Not Working - Full Clean
```bash
# Clear all caches and reinstall
rm -rf node_modules .expo
npm install --legacy-peer-deps
npx expo start --clear
```

### Step 3: Test Again
Scan the QR code with Expo Go and the error should be resolved.

## Why This Happens
- Expo Go expects Expo's metro config, not bare React Native's
- The `expo/metro-config` provides the correct module resolution for Expo Go
- This ensures `require()` is available in the runtime context

