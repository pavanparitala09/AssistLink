# AssistLink - React Native Mobile App

AssistLink is a comprehensive React Native mobile application designed to provide specialized support for individuals with disabilities and elderly people, enabling them to maintain independence, comfort, and dignity in their daily lives.

## Features

- **User Registration & Profile Management**: Dual registration system for care recipients and caregivers
- **Caregiver Matching**: Intelligent assignment system matching caregivers with users
- **Caregiver Booking**: Specialized booking system for examination support and daily care
- **Dashboard**: Recurring and one-time assistance scheduling
- **Real-time Communication**: In-app messaging and notifications
- **Location Services**: GPS-based caregiver tracking and proximity matching
- **Need Assessment Tool**: Digital forms for capturing specific care requirements
- **Emergency Contact System**: Quick access to emergency services
- **Feedback & Rating System**: Bidirectional rating system for quality assurance
- **Accessibility Features**: Screen reader compatibility, voice commands, and large text options

## Tech Stack

- **Frontend**: React Native 0.72.6
- **Navigation**: React Navigation 6
- **Backend**: Supabase (PostgreSQL, Authentication, Real-time, Storage)
- **Icons**: React Native Vector Icons
- **Maps**: React Native Maps
- **Storage**: AsyncStorage
- **Location**: React Native Geolocation Service

## Prerequisites

- Node.js 18+ and npm/yarn
- React Native development environment set up
- Android Studio (for Android development)
- Xcode (for iOS development - macOS only)
- Supabase account (free tier works)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd AssistLink-Project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install iOS dependencies (macOS only)**
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   SUPABASE_URL=your_supabase_project_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   GOOGLE_MAPS_API_KEY=your_google_maps_api_key (optional)
   ```

5. **Set up the database**
   - Go to your Supabase project SQL Editor
   - Run the SQL script from `supabase/schema.sql`
   - This will create all necessary tables, indexes, and security policies

6. **Run the application**

   For Android:
   ```bash
   npm run android
   ```

   For iOS (macOS only):
   ```bash
   npm run ios
   ```

## Project Structure

```
AssistLink-Project/
├── src/
│   ├── pages/            # Page components
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── CaregiverMatching.jsx
│   │   ├── CareRequest.jsx
│   │   ├── Chat.jsx
│   │   ├── Emergency.jsx
│   │   ├── Settings.jsx
│   │   └── HelpSupport.jsx
│   ├── context/          # React contexts
│   │   ├── AuthContext.jsx
│   │   └── AppContext.jsx
│   ├── lib/              # Utilities and configurations
│   │   └── supabase.js   # Supabase client
│   └── App.jsx           # Main app component with navigation
├── android/              # Android native code
├── ios/                   # iOS native code
├── supabase/
│   └── schema.sql        # Database schema
└── package.json
```

## Key Features Implementation

### Authentication
- Email/password authentication via Supabase Auth
- Role-based access (User/Caregiver)
- Protected routes using React Navigation
- Session management with AsyncStorage

### Navigation
- Bottom tab navigation for main screens
- Drawer navigation for secondary screens
- Stack navigation for authentication flow

### Real-time Features
- Supabase Real-time subscriptions for messages
- Live notifications
- Real-time booking updates

### Accessibility
- Large text mode toggle
- High contrast mode
- Screen reader support
- Touch-friendly UI components

### Native Features
- Location services with permissions
- Phone calling integration
- Push notifications (can be configured)
- Native maps integration

## Environment Variables

Create a `.env` file with the following variables:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
GOOGLE_MAPS_API_KEY=your_google_maps_api_key (optional)
```

## Database Schema

The database includes the following main tables:
- `profiles` - User profiles
- `caregivers` - Caregiver-specific information
- `bookings` - Service bookings
- `messages` - Chat messages
- `reviews` - Ratings and reviews
- `emergency_contacts` - Emergency contact information
- `notifications` - User notifications

See `supabase/schema.sql` for complete schema definition.

## Building for Production

### Android

1. Generate a signed APK:
   ```bash
   cd android
   ./gradlew assembleRelease
   ```

2. Or generate an AAB for Play Store:
   ```bash
   ./gradlew bundleRelease
   ```

### iOS

1. Open the project in Xcode:
   ```bash
   open ios/AssistLink.xcworkspace
   ```

2. Configure signing and build for release in Xcode

## Troubleshooting

### Metro bundler issues
```bash
npm start -- --reset-cache
```

### Android build issues
```bash
cd android && ./gradlew clean && cd ..
```

### iOS build issues
```bash
cd ios && pod deintegrate && pod install && cd ..
```

### Supabase connection issues
- Verify your `.env` file has the correct values
- Make sure environment variables are loaded properly
- Check Supabase project is active

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, email support@assistlink.com or visit the Help & Support section in the app.

## Roadmap

- [ ] Video call integration (WebRTC)
- [ ] Google Maps integration
- [ ] SMS notifications (Twilio)
- [ ] Advanced matching algorithm
- [ ] Recurring booking management
- [ ] Payment integration
- [ ] Multi-language support
