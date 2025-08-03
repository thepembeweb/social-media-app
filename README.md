# Social Media App

> A modern React Native social media app built with Expo that enables users to create posts, interact with content, and stay connected. Features real-time updates, push notifications, and a sleek user interface perfect for social networking.

![GitHub](https://img.shields.io/github/license/mashape/apistatus.svg)

## Social Media App

![Social Media App screenshot](assets/app-screenshot.png)

## Features

### 🔐 Authentication

- **Simple Sign-in**: Quick username-based authentication
- **Secure Sessions**: JWT token-based session management with secure storage
- **Auto-generated Profiles**: Random avatar assignment for new users

### 📱 Core Social Features

- **Create Posts**: Share thoughts and updates with the community
- **Interactive Feed**: Infinite scroll through posts with pull-to-refresh
- **Like System**: Like and unlike posts with real-time updates
- **Comments**: Add comments to posts with rich interaction capabilities

### 🔔 Real-time Notifications

- **Push Notifications**: Get notified when someone likes your post or comments
- **Background Updates**: Stay updated even when the app is closed
- **Deep Linking**: Tap notifications to navigate directly to relevant content

### 🎨 User Experience

- **Responsive Design**: Optimized for all screen sizes with Tailwind CSS
- **Smooth Animations**: Polished interactions and transitions
- **Dark/Light Mode**: Automatic theme adaptation

### 🛠️ Technical Features

- **Real-time Updates**: TanStack Query for efficient data fetching and caching
- **Infinite Scroll**: Seamless pagination for posts and comments
- **Optimistic Updates**: Instant UI feedback for better user experience
- **Error Handling**: Comprehensive error management and user feedback
- **Cross-platform**: Works on iOS, Android, and Web

### 📊 Performance

- **Efficient Data Loading**: Cursor-based pagination and smart caching
- **Background Sync**: Automatic data synchronization when app regains focus

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Yarn](https://yarnpkg.com/) or [npm](https://www.npmjs.com/)

### Installation

1. **Clone the repository:**

   ```sh
   git clone https://github.com/thepembeweb/social-media-app.git
   cd social-media-app
   ```

2. **Install dependencies:**

   ```sh
   yarn install
   # or
   npm install
   ```

3. **Start the Expo development server:**

   ```sh
   expo start
   ```

4. **Run on your device or simulator:**
   - Scan the QR code with Expo Go (iOS/Android)
   - Or press `i` for iOS simulator, `a` for Android emulator

## Built With

- [React Native](https://reactnative.dev/) - The mobile framework used
- [Expo](https://expo.dev/) - The platform used to build the universal app
- [Expo Router](https://docs.expo.dev/router/introduction/) - File-based routing and navigation
- [TanStack Query](https://tanstack.com/query/latest) - Powerful data synchronization for React
- [NativeWind](https://www.nativewind.dev/) - Tailwind CSS for React Native
- [Expo Notifications](https://docs.expo.dev/versions/latest/sdk/notifications/) - Push notifications system
- [Neon Database](https://neon.tech/) - Serverless Postgres database
- [JWT](https://jwt.io/) - Secure authentication tokens
- [TypeScript](https://www.typescriptlang.org/) - The programming language used
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Dayjs](https://day.js.org/) - Lightweight date library for time formatting

## Authors

- **[Pemberai Sweto](https://github.com/thepembeweb)** - _Initial work_ - [Social Media App](https://github.com/thepembeweb/social-media-app)
