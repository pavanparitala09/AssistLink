# Run App on Android - Easy Methods

## Method 1: Expo with Android Emulator (Easiest)

### Step 1: Start Android Emulator
1. Open **Android Studio**
2. **Tools → Device Manager**
3. Click **▶ Play button** to start emulator
4. Wait for emulator to boot

### Step 2: Start Expo
```bash
npx expo start
```

### Step 3: Open on Emulator
When Expo starts, **press 'a'** on your keyboard
- This will automatically open the app on your Android emulator!

**No need for `npm run android` or gradlew!**

---

## Method 2: Expo with QR Code (Phone)

### Step 1: Start Expo
```bash
npx expo start
```

### Step 2: On Your Phone
1. Install **Expo Go** from Play Store
2. Open **Expo Go** app
3. **Scan the QR code** from terminal
4. App loads on your phone!

---

## Method 3: Fix Native Android Build (Advanced)

If you really want to use `npm run android`, you need to:

### Step 1: Set Environment Variables Properly

1. **Find your Android SDK path:**
   - Usually: `C:\Users\YourUsername\AppData\Local\Android\Sdk`
   - Or check in Android Studio: **Tools → SDK Manager**

2. **Set ANDROID_HOME:**
   - Press `Win + R` → type `sysdm.cpl` → Enter
   - **Advanced** → **Environment Variables**
   - **System variables** → **New**
   - Name: `ANDROID_HOME`
   - Value: `C:\Users\YourUsername\AppData\Local\Android\Sdk`
   - Click **OK**

3. **Add to PATH:**
   - Edit **Path** variable
   - Add: `%ANDROID_HOME%\platform-tools`
   - Add: `%ANDROID_HOME%\tools`
   - Click **OK** on all windows

4. **RESTART TERMINAL** (Very Important!)
   - Close ALL terminals
   - Open NEW PowerShell
   - Test: `adb version`

### Step 2: Initialize Android Project

Your Android folder is incomplete. You need to:

```bash
# Option A: Use Expo prebuild (recommended)
npx expo prebuild

# Option B: Copy from fresh React Native project
npx react-native init TempProject
# Copy android folder from TempProject
```

### Step 3: Run
```bash
npm run android
```

---

## ⚡ Recommended: Use Method 1 or 2

**Just use Expo - it's much easier!**

```bash
# Start emulator in Android Studio first
# Then:
npx expo start
# Press 'a' to open on emulator
```

This avoids all the Android project setup issues!






