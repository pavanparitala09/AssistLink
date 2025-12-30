# Demo Mode Guide - Testing UI Without Supabase

## ✅ Demo Mode Enabled

I've enabled **Demo Mode** in your app so you can test the UI without configuring Supabase!

## How to Use Demo Mode

### Option 1: Quick Demo Login (Easiest)

1. Open the app
2. On the **Login screen**, you'll see a green button: **"Demo Login (Any Credentials)"**
3. Click that button - it will automatically log you in!
4. You'll be taken to the Dashboard

### Option 2: Use Any Credentials

1. On the Login screen, enter **any email and password**
2. Click "Sign In"
3. It will work! (In demo mode, any credentials are accepted)

### Option 3: Register New Account

1. Go to Register screen
2. Fill in the form (or leave some fields empty)
3. Accept terms and conditions
4. Click "Create Account"
5. It will create a demo account and log you in!

## What Works in Demo Mode

✅ **All UI Screens** - You can navigate through everything
✅ **Login/Register** - Works with any credentials
✅ **Dashboard** - Shows mock data
✅ **All Pages** - Caregiver Matching, Chat, Settings, etc.
✅ **Navigation** - Bottom tabs and drawer menu work

## What Doesn't Work (Expected)

❌ **Real Data** - All data is mock/demo data
❌ **Supabase Features** - Database, real-time, etc. won't work
❌ **Actual Authentication** - No real user accounts

## Disable Demo Mode

When you're ready to use real Supabase:

1. Open `src/context/AuthContext.jsx`
2. Find this line:
   ```javascript
   const DEMO_MODE = true; // Change to false when you have Supabase configured
   ```
3. Change it to:
   ```javascript
   const DEMO_MODE = false;
   ```
4. Add your Supabase credentials to `src/lib/supabase.js`

## Testing All Screens

### Navigation Flow:
1. **Login** → Click "Demo Login" button
2. **Dashboard** → See welcome screen and quick actions
3. **Request Tab** → Create care requests
4. **Schedule Tab** → Browse caregivers
5. **Messages Tab** → View chat interface
6. **Profile Tab** → Access settings
7. **Drawer Menu** → Emergency, Help & Support

### All Screens Available:
- ✅ Login
- ✅ Register
- ✅ Profile Setup
- ✅ Dashboard
- ✅ Caregiver Matching
- ✅ Care Request
- ✅ Chat
- ✅ Emergency
- ✅ Settings
- ✅ Help & Support

## Quick Test Steps

1. **Start the app:**
   ```bash
   npx expo start --web
   # or
   npx expo start  # then scan QR code
   ```

2. **On Login screen:**
   - Click the green **"Demo Login"** button
   - OR enter any email/password and click "Sign In"

3. **Explore the app:**
   - Navigate through all tabs
   - Try all features
   - Check all screens

## Notes

- Demo mode creates a temporary user session
- When you close the app, you'll need to login again
- All data is mock data for UI testing purposes
- Perfect for checking design, layout, and navigation!

Enjoy testing your UI! 🎨







