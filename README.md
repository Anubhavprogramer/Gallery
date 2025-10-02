# 📱 Stash - Photo Gallery App

A modern React Native photo gallery app built with Expo, featuring cloud sync, authentication, and voice captions.

![Stash Logo](./assets/images/icon.png)

## ✨ Features

- 🔐 **Google Authentication** - Secure login with Clerk
- 📸 **Photo Management** - Upload photos from camera or gallery
- 🎤 **Voice Captions** - Add captions using voice input
- ☁️ **Cloud Sync** - Firebase integration for cross-device sync
- 💾 **Local Storage** - AsyncStorage for offline functionality
- 🎨 **Modern UI** - Clean, intuitive interface with tab navigation
- 📱 **Cross Platform** - Works on Android and iOS

## 🛠️ Tech Stack

- **React Native** with Expo
- **Clerk** for authentication
- **Firebase** (Firestore + Storage) for cloud data
- **AsyncStorage** for local persistence
- **Expo Router** for navigation
- **Expo Image Picker** for photo selection
- **TypeScript** for type safety

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Expo CLI
- Android Studio (for Android builds)
- Xcode (for iOS builds)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Anubhavprogramer/Gallery.git
   cd Gallery
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_key_here
   ```

4. **Configure Firebase**
   Update `config/firebase.ts` with your Firebase project credentials

5. **Start the development server**
   ```bash
   npx expo start
   ```

## 📱 Building the App

### Development Build
```bash
npx expo run:android
npx expo run:ios
```

### Production APK
```bash
eas build --platform android --profile preview
```

### Production Build
```bash
eas build --platform all --profile production
```

## 🔧 Configuration

### Firebase Setup
1. Create a Firebase project
2. Enable Firestore and Storage
3. Add your config to `config/firebase.ts`

### Clerk Setup
1. Create a Clerk project
2. Enable Google OAuth
3. Add your publishable key to `.env`

## 📁 Project Structure

```
stash/
├── app/                    # Main app screens
│   ├── (auth)/            # Authentication screens
│   └── (tabs)/            # Tab navigation screens
├── components/            # Reusable components
├── services/             # API and storage services
├── config/               # Configuration files
├── assets/               # Images and static assets
└── constants/            # App constants
```

## 🎯 Key Components

- **StorageService** - Manages local and cloud storage
- **FirebaseService** - Handles Firebase operations
- **UploadModal** - Photo upload with caption input
- **ClerkProvider** - Authentication wrapper

## 🔑 Environment Variables

```env
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
```

## 📸 Screenshots

*Upload your app screenshots here*

## 🚧 Development

### Running in Development
```bash
npx expo start --clear    # Clear cache
npx expo start --tunnel   # Use tunnel for external access
```

### Testing
```bash
npm test                  # Run tests
npx expo doctor          # Check for issues
```

## 🔐 Permissions

The app requires the following permissions:
- **Camera** - Take photos
- **Storage** - Access photo gallery
- **Microphone** - Voice input for captions
- **Internet** - Cloud sync

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Developer

**Anubhav** - [@Anubhavprogramer](https://github.com/Anubhavprogramer)

## 🙏 Acknowledgments

- [Expo](https://expo.dev) - Development platform
- [Clerk](https://clerk.com) - Authentication service
- [Firebase](https://firebase.google.com) - Backend services
- React Native community for amazing libraries


