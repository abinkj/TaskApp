# 📱 TaskApp - React Native Task Management App

A modern, cross-platform task management application built with React Native, featuring user authentication, task persistence, and push notifications.

## ✨ Features

### 🔐 Authentication
- **User Registration & Login** with persistent sessions
- **Secure token-based authentication** using AsyncStorage
- **Auto-login** on app restart
- **Logout functionality** with data cleanup

### 📋 Task Management
- **Create, Read, Update, Delete** tasks
- **Task prioritization** (Low, Medium, High)
- **Task completion tracking**
- **Task descriptions** and metadata
- **Persistent storage** using AsyncStorage

### 🔔 Notifications
- **Push notification support** for task reminders
- **Local notification scheduling**
- **Notification channel management**

### 🎨 User Experience
- **Modern UI/UX** with React Navigation
- **Cross-platform compatibility** (iOS & Android)
- **TypeScript support** for type safety
- **Redux state management** for predictable state updates

## 🛠️ Tech Stack & Libraries

### Core Framework
- **React Native 0.74.5** - Cross-platform mobile development
- **TypeScript 5.0.4** - Type-safe JavaScript development

### State Management
- **Redux Toolkit 2.9.0** - Predictable state container with simplified Redux logic
- **React Redux 9.2.0** - React bindings for Redux

### Navigation
- **React Navigation 6.x** - Navigation library for React Native
  - `@react-navigation/native` - Core navigation functionality
  - `@react-navigation/native-stack` - Stack navigator
  - `@react-navigation/bottom-tabs` - Tab navigator
  - `@react-navigation/stack` - Stack navigator with gestures

### Data Persistence
- **AsyncStorage 2.2.0** - Local storage for React Native
  - Used for: User authentication tokens, task data persistence

### Networking
- **Axios 1.11.0** - HTTP client for API requests
  - Used for: User authentication with reqres.in API

### Notifications
- **react-native-push-notification 8.1.1** - Local and remote push notifications
- **@react-native-community/push-notification-ios 1.11.0** - iOS push notification support

### UI Components
- **@react-native-community/datetimepicker 8.4.4** - Date and time picker components
- **react-native-gesture-handler 2.16.2** - Native gesture handling
- **react-native-safe-area-context 4.10.5** - Safe area handling for different devices

### Utilities
- **react-native-uuid 2.0.3** - UUID generation for unique task IDs

## 🚀 Setup Instructions

### Prerequisites
- **Node.js** >= 18
- **React Native development environment** set up
- **Android Studio** (for Android development)
- **Xcode** (for iOS development, macOS only)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd TaskApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **iOS Setup** (macOS only)
   ```bash
   cd ios && pod install && cd ..
   ```

### Running the App

#### Start Metro Bundler
```bash
npm start
# or
yarn start
```

#### Android
```bash
npm run android
# or
yarn android
```

#### iOS
```bash
npm run ios
# or
yarn ios
```

## 📱 App Structure

```
src/
├── navigation/           # Navigation configuration
│   ├── AuthStack.tsx    # Authentication flow navigation
│   └── MainStack.tsx    # Main app navigation
├── screens/             # Screen components
│   ├── LoginScreen/     # User login
│   ├── Register/        # User registration
│   ├── TaskList/        # Task list view
│   ├── AddEditTasks/    # Create/edit tasks
│   └── TaskDetail/      # Task details view
├── services/            # External services
│   ├── api/            # API calls
│   ├── notifications/  # Push notification handling
│   └── storage/        # AsyncStorage utilities
└── store/              # Redux store
    ├── authSlice.tsx   # Authentication state
    ├── taskSlice.tsx   # Task management state
    └── index.tsx       # Store configuration
```

## 🔧 Configuration

### API Configuration
The app uses [reqres.in](https://reqres.in) for authentication testing:
- **Test Email**: `eve.holt@reqres.in`
- **Test Password**: `cityslicka`

### Notification Setup
- **Android**: Automatic channel creation for task reminders
- **iOS**: Requires proper provisioning profile for push notifications

## 🧪 Testing

Run the test suite:
```bash
npm test
# or
yarn test
```

## 📦 Build & Deployment

### Android
```bash
cd android
./gradlew assembleRelease
```

### iOS
1. Open `ios/TaskApp.xcworkspace` in Xcode
2. Select your target device/simulator
3. Build and run

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React Native](https://reactnative.dev) for the amazing framework
- [reqres.in](https://reqres.in) for providing a test API
- [React Navigation](https://reactnavigation.org) for navigation solutions
- [Redux Toolkit](https://redux-toolkit.js.org) for state management

## 📞 Support

If you have any questions or need help, please open an issue in the repository.

---

**Happy Task Managing! 📝✨**