# How to View UI on Mobile or Android Studio

## Option 1: View on Android Phone via QR Code (Easiest)

### Step 1: Start Expo
```bash
npx expo start
```

### Step 2: On Your Phone
1. **Install Expo Go** from Google Play Store
2. **Open Expo Go** app
3. **Scan the QR code** shown in the terminal
4. App will load on your phone!

**Pros:** Fast, no setup needed
**Cons:** Some native features limited in Expo Go

---

## Option 2: Android Studio Emulator (Recommended for Full Testing)

### Step 1: Install Android Studio

1. **Download Android Studio**
   - Go to: https://developer.android.com/studio
   - Download and install

2. **Install Android SDK**
   - Open Android Studio
   - Go to: **Tools → SDK Manager**
   - Install **Android SDK Platform 33** (or latest)
   - Install **Android SDK Build-Tools**
   - Click "Apply" and wait for installation

### Step 2: Create Virtual Device (Emulator)

1. **Open Device Manager**
   - In Android Studio: **Tools → Device Manager**
   - Or click the phone icon in toolbar

2. **Create Device**
   - Click **"Create Device"** button
   - Select a device (e.g., **Pixel 5** or **Pixel 6**)
   - Click **"Next"**

3. **Select System Image**
   - Choose **API 33** or **API 34** (latest)
   - If not installed, click **"Download"** next to it
   - Wait for download (this takes time)
   - Click **"Next"** → **"Finish"**

4. **Start Emulator**
   - Click the **▶ Play button** next to your device
   - Wait for emulator to boot (first time takes 2-3 minutes)

### Step 3: Set Environment Variables (Windows)

1. **Find Android SDK Location**
   - Usually: `C:\Users\YourUsername\AppData\Local\Android\Sdk`
   - Or check in Android Studio: **Tools → SDK Manager** (see "Android SDK Location")

2. **Add to System Environment Variables**
   - Press `Win + R`, type `sysdm.cpl`, press Enter
   - Go to **"Advanced"** tab → **"Environment Variables"**
   - Under **"System variables"**, click **"New"**
   - Variable name: `ANDROID_HOME`
   - Variable value: `C:\Users\YourUsername\AppData\Local\Android\Sdk`
   - Click **"OK"**

3. **Add to PATH**
   - Find **"Path"** in System variables, click **"Edit"**
   - Click **"New"** and add these (replace with your SDK path):
     ```
     %ANDROID_HOME%\platform-tools
     %ANDROID_HOME%\tools
     %ANDROID_HOME%\tools\bin
     ```
   - Click **"OK"** on all windows

4. **Restart Terminal/PowerShell**
   - Close and reopen your terminal
   - This is important for changes to take effect

### Step 4: Verify Setup

```bash
# Check if ADB is working
adb version

# Check if emulator is detected
adb devices
```

You should see your emulator listed.

### Step 5: Run the App

```bash
# Make sure emulator is running first!
# Then run:
npm run android
```

This will:
- Build the app
- Install on emulator
- Launch automatically

---

## Option 3: Physical Android Device via USB

### Step 1: Enable Developer Options

1. On your Android phone:
   - Go to **Settings → About Phone**
   - Find **"Build Number"**
   - **Tap it 7 times** (you'll see "You are now a developer!")

2. **Enable USB Debugging**
   - Go to **Settings → Developer Options**
   - Enable **"USB Debugging"**
   - Enable **"Install via USB"** (if available)

### Step 2: Connect Phone

1. **Connect phone to computer** via USB cable
2. **Accept USB debugging prompt** on phone (if appears)
3. **Verify connection:**
   ```bash
   adb devices
   ```
   You should see your device listed

### Step 3: Run App

```bash
npm run android
```

App will install and launch on your phone!

---

## Quick Start Guide

### For QR Code (Fastest):
```bash
npx expo start
# Scan QR with Expo Go app
```

### For Android Studio:
1. Install Android Studio
2. Create emulator
3. Start emulator
4. Run: `npm run android`

### For Physical Device:
1. Enable USB debugging
2. Connect via USB
3. Run: `npm run android`

---

## Troubleshooting

### "adb is not recognized"
- Environment variables not set correctly
- Restart terminal after setting variables
- Check `ANDROID_HOME` path is correct

### "No devices found"
- Make sure emulator is running
- Or phone is connected with USB debugging enabled
- Run `adb devices` to check

### "gradlew.bat not found"
- Android project structure incomplete
- Try: `npx react-native init TempProject` and copy android folder
- Or use Expo: `npx expo start`

### Emulator is slow
- Enable hardware acceleration in BIOS
- Increase RAM allocation in AVD settings
- Use x86_64 system image (faster than ARM)

---

## Recommended: Start with QR Code

**Easiest way to see UI on phone:**

```bash
npx expo start
```

Then:
1. Install Expo Go on your phone
2. Scan QR code
3. See your app!

---

## Next Steps After Setup

Once you can see the app:

1. **Test Login:** Click "Demo Login" button (green button)
2. **Navigate:** Try all tabs and screens
3. **Check UI:** Verify all designs and layouts
4. **Test Features:** Try all buttons and forms

Enjoy testing your UI! 🎨📱






