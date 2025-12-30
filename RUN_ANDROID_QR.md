# Run AssistLink on Android Device via QR Code

## Method 1: Using Expo Dev Client (Recommended for QR Code)

### Step 1: Install Expo CLI
```bash
npm install -g expo-cli
```

### Step 2: Install Expo Dev Client
```bash
npm install expo-dev-client
```

### Step 3: Start Metro Bundler with QR Code
```bash
npx expo start --dev-client
```

This will display a QR code that you can scan with your Android device.

### Step 4: Install Expo Go or Dev Client on Your Phone
- Download **Expo Go** from Google Play Store (for Expo projects)
- OR build a development build with Expo Dev Client

---

## Method 2: Direct Network Connection (Easier for Bare React Native)

### Step 1: Connect Your Phone and Computer to Same WiFi

### Step 2: Find Your Computer's IP Address

**Windows:**
```bash
ipconfig
```
Look for "IPv4 Address" (e.g., 192.168.1.100)

**Mac/Linux:**
```bash
ifconfig
```
or
```bash
ip addr show
```

### Step 3: Start Metro Bundler
```bash
npm start
```

### Step 4: Build and Install APK on Your Device

**Option A: Build Debug APK**
```bash
cd android
./gradlew assembleDebug
cd ..
```

The APK will be at: `android/app/build/outputs/apk/debug/app-debug.apk`

Transfer this to your phone and install it.

**Option B: Direct Install via USB**
```bash
npm run android
```
(Make sure USB debugging is enabled on your phone)

### Step 5: Shake Device or Press Menu
- Shake your device
- Or press the menu button
- Select "Settings" → "Debug server host & port for device"
- Enter: `YOUR_IP_ADDRESS:8081` (e.g., `192.168.1.100:8081`)

---

## Method 3: Quick Start (Simplest)

### Step 1: Start Metro Bundler
```bash
npm start
```

### Step 2: In a new terminal, run:
```bash
npm run android
```

This will:
- Build the app
- Install it on your connected device/emulator
- Connect to Metro automatically

**Note:** Your phone must be connected via USB with USB debugging enabled.

---

## Troubleshooting

### If QR code doesn't work:
- Use Method 2 (Network connection)
- Or use Method 3 (USB connection)

### If "No devices found":
1. Enable USB debugging on your Android device
2. Connect phone via USB
3. Accept the USB debugging prompt on your phone
4. Run `adb devices` to verify connection

### If Metro bundler can't connect:
1. Make sure phone and computer are on same WiFi
2. Check firewall settings
3. Use USB connection instead







