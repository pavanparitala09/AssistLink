# Fix: React Version Conflict Error

## The Problem

You're trying to install `expo-dev-client`, but there's a version conflict:

- **Your project has:** `react@18.2.0`
- **react-dom@18.3.1 requires:** `react@^18.3.1` (version 18.3.1 or higher)
- **Conflict:** These versions don't match!

## Why This Happens

When you run `npm install expo-dev-client`, npm tries to install dependencies, but `react-dom@18.3.1` was installed (or is being requested) which needs React 18.3.1+, while your project uses React 18.2.0.

## Solutions

### Solution 1: Use --legacy-peer-deps (Quick Fix)

```bash
npm install expo-dev-client --legacy-peer-deps
```

This tells npm to ignore the peer dependency conflict. It's usually safe for development.

### Solution 2: Downgrade react-dom to Match React (Recommended)

Since your project uses `react@18.2.0`, downgrade `react-dom` to match:

```bash
npm install react-dom@18.2.0 --legacy-peer-deps
```

Then try installing expo-dev-client again:

```bash
npm install expo-dev-client --legacy-peer-deps
```

### Solution 3: Do You Even Need expo-dev-client?

**Question:** Why are you installing `expo-dev-client`?

- **If you're using Expo Go:** You DON'T need `expo-dev-client`! Just use:
  ```bash
  npx expo start
  ```
  Then scan QR code with Expo Go.

- **If you need custom native modules:** Then you DO need `expo-dev-client`.

**For most development/testing, you don't need expo-dev-client!**

## Recommended Action

Since you're just testing the UI:

1. **Don't install expo-dev-client** - you don't need it for Expo Go
2. **Just run:**
   ```bash
   npx expo start --clear
   ```
3. **Test on your phone/emulator** with Expo Go

If you really need expo-dev-client later, use Solution 2 above.



