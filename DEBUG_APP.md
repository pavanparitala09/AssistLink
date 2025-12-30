# Debug: App Loading But Not Opening

## Common Issues and Fixes

### 1. Check Console/Logs
Open the Expo Go app and check:
- Shake your device to open developer menu
- Or press `Ctrl+M` (Android) / `Cmd+D` (iOS) in emulator
- Check "Show Element Inspector" or "Debug Remote JS"

### 2. Supabase Credentials Issue
The app might be stuck because Supabase credentials are not set. I've added a mock client to prevent crashes.

**To fix:**
1. Open `src/lib/supabase.js`
2. Replace `YOUR_SUPABASE_URL_HERE` with your actual Supabase URL
3. Replace `YOUR_SUPABASE_ANON_KEY_HERE` with your actual key

### 3. Icon Library Issue
`react-native-vector-icons` doesn't work in Expo Go. I've switched to `@expo/vector-icons`.

**If you see icon errors:**
- The app should now use Expo's built-in icons
- Icons are mapped from MaterialCommunityIcons to Ionicons

### 4. Navigation Error
If navigation is failing:

**Check:**
- Make sure `@react-navigation/native` and related packages are installed
- Check if there are any navigation errors in console

### 5. Quick Test - Simplified App

To test if the basic app works, temporarily replace `src/App.jsx` with:

```javascript
import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>AssistLink App is Working!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  text: {
    fontSize: 24,
    color: '#2563EB',
  },
});
```

If this works, the issue is in the navigation or context setup.

### 6. Clear Cache and Restart

```bash
# Stop the current server (Ctrl+C)
# Then:
npx expo start --clear
```

### 7. Check for JavaScript Errors

In Expo Go:
1. Shake device or press menu button
2. Select "Debug Remote JS"
3. Open Chrome DevTools (should open automatically)
4. Check Console tab for errors

### 8. Reinstall Dependencies

```bash
rm -rf node_modules
npm install --legacy-peer-deps
npx expo start --clear
```

## Most Likely Issues

1. **Supabase Error** - Mock client added, should work now
2. **Icon Library** - Switched to Expo icons
3. **Navigation Setup** - Check console for navigation errors

## Next Steps

1. **Check the console/logs** for specific error messages
2. **Try the simplified app** to see if basic React Native works
3. **Update Supabase credentials** if you have them
4. **Share the error message** from console if you see one







