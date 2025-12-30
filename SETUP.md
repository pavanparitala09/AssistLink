# AssistLink React Native Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:

1. **Node.js** (v18 or higher)
2. **React Native CLI**
   ```bash
   npm install -g react-native-cli
   ```
3. **Android Studio** (for Android development)
   - Install Android SDK
   - Set up Android emulator or connect a physical device
4. **Xcode** (for iOS development - macOS only)
   - Install Xcode from App Store
   - Install CocoaPods: `sudo gem install cocoapods`

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Wait for the project to be fully set up (takes ~2 minutes)
4. Go to Project Settings > API
5. Copy your:
   - Project URL
   - Anon/Public key

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here
GOOGLE_MAPS_API_KEY=your-google-maps-key (optional)
```

**Note**: For React Native, you may need to use `react-native-config` or manually configure environment variables. For now, you can hardcode them in `src/lib/supabase.js` for testing.

### 4. Set Up Database

1. In your Supabase dashboard, go to SQL Editor
2. Click "New Query"
3. Copy and paste the entire contents of `supabase/schema.sql`
4. Click "Run" to execute the SQL
5. Verify tables were created by going to Table Editor

### 5. iOS Setup (macOS only)

```bash
cd ios
pod install
cd ..
```

### 6. Run the Application

**For Android:**
```bash
npm run android
```

**For iOS (macOS only):**
```bash
npm run ios
```

**Start Metro Bundler:**
```bash
npm start
```

## Android Setup Details

1. **Install Android Studio**
   - Download from [developer.android.com](https://developer.android.com/studio)
   - Install Android SDK (API 33 or higher)
   - Set up Android Virtual Device (AVD)

2. **Configure Environment Variables**
   Add to your `~/.bashrc` or `~/.zshrc`:
   ```bash
   export ANDROID_HOME=$HOME/Library/Android/sdk
   export PATH=$PATH:$ANDROID_HOME/emulator
   export PATH=$PATH:$ANDROID_HOME/tools
   export PATH=$PATH:$ANDROID_HOME/tools/bin
   export PATH=$PATH:$ANDROID_HOME/platform-tools
   ```

3. **Enable Developer Options on Device**
   - Go to Settings > About Phone
   - Tap "Build Number" 7 times
   - Go back and enable "USB Debugging"

## iOS Setup Details (macOS only)

1. **Install Xcode**
   - Download from App Store
   - Install Command Line Tools: `xcode-select --install`

2. **Install CocoaPods**
   ```bash
   sudo gem install cocoapods
   ```

3. **Install iOS Dependencies**
   ```bash
   cd ios
   pod install
   cd ..
   ```

4. **Configure Signing**
   - Open `ios/AssistLink.xcworkspace` in Xcode
   - Select your development team in Signing & Capabilities

## Testing the Application

### Create a Test User

1. Launch the app
2. Navigate to Register
3. Fill in the registration form
4. Choose either "Care Recipient" or "Caregiver" role
5. Complete registration
6. Complete profile setup
7. You should be redirected to the dashboard

### Test Features

- **Authentication**: Login/Logout functionality
- **Dashboard**: View upcoming appointments and quick actions
- **Caregiver Matching**: Browse and filter available caregivers
- **Request Care**: Create a new care request
- **Chat**: Send messages (mock data for now)
- **Emergency**: Test emergency features
- **Settings**: Configure accessibility options

## Common Issues

### Metro Bundler Issues
```bash
npm start -- --reset-cache
```

### Android Build Errors
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### iOS Build Errors
```bash
cd ios
pod deintegrate
pod install
cd ..
npm run ios
```

### Supabase Connection Error
- Verify your environment variables are set correctly
- For React Native, you may need to use `react-native-config`:
  ```bash
  npm install react-native-config
  ```
- Or hardcode credentials in `src/lib/supabase.js` for testing

### Location Permission Issues
- Android: Add permissions in `android/app/src/main/AndroidManifest.xml`
- iOS: Add location permissions in `ios/AssistLink/Info.plist`

## Environment Variables in React Native

React Native doesn't support `.env` files by default. You have two options:

### Option 1: Use react-native-config (Recommended)

1. Install:
   ```bash
   npm install react-native-config
   ```

2. Create `.env` file:
   ```env
   SUPABASE_URL=your_url
   SUPABASE_ANON_KEY=your_key
   ```

3. Update `src/lib/supabase.js`:
   ```javascript
   import Config from 'react-native-config';
   const supabaseUrl = Config.SUPABASE_URL;
   const supabaseAnonKey = Config.SUPABASE_ANON_KEY;
   ```

### Option 2: Hardcode for Development

Temporarily hardcode values in `src/lib/supabase.js`:
```javascript
const supabaseUrl = 'https://your-project.supabase.co';
const supabaseAnonKey = 'your-anon-key';
```

## Next Steps

1. **Customize Branding**: Update colors in component styles
2. **Add Real Data**: Connect to actual Supabase data instead of mock data
3. **Configure Push Notifications**: Set up push notification services
4. **Add Google Maps**: Integrate Google Maps API for location features
5. **Build for Production**: Follow the build instructions in README.md

## Production Deployment

### Android

1. Generate a signed APK or AAB
2. Upload to Google Play Store

### iOS

1. Configure App Store Connect
2. Archive and upload via Xcode
3. Submit for review

## Support

If you encounter any issues:
1. Check the browser console for errors
2. Verify all environment variables are set
3. Ensure database schema is properly set up
4. Review the README.md for additional information
5. Check React Native documentation: [reactnative.dev](https://reactnative.dev)
