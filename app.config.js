export default {
  expo: {
    name: "social-media-app",
    slug: "social-media-app",
    scheme: "social-media-app",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "automatic",
    newArchEnabled: true,
    splash: {
      image: "./assets/splash-icon.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff",
    },
    ios: {
      supportsTablet: true,
      icon: {
        dark: "./assets/icon.png",
        light: "./assets/icon.png",
        tinted: "./assets/icon.png",
      },
      bundleIdentifier: "com.pembeweb.social-media-app",
      infoPlist: {
        ITSAppUsesNonExemptEncryption: false,
      },
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#ffffff",
      },
      package: "com.pembeweb.SocialMediaApp",
      googleServicesFile:
        process.env.GOOGLE_SERVICES_JSON ?? "./google-services.json",
    },
    web: {
      favicon: "./assets/favicon.png",
      output: "server",
    },
    plugins: [
      [
        "expo-router",
        {
          origin: "http://localhost:8081",
        },
      ],
      "expo-secure-store",
    ],
    extra: {
      router: {
        origin: "http://localhost:8081",
      },
      eas: {
        projectId: "9b4e7a1c-2d6f-4e8a-9c3b-8f5e2a7d4c6b",
      },
    },
  },
};
