import type { ExpoConfig, ConfigContext } from "expo/config";

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: "Locus",
  slug: "locus",
  scheme: "locus",
  owner: "krish0723",
  version: "0.1.0",
  orientation: "portrait",
  icon: "./assets/icon.png",
  userInterfaceStyle: "dark",
  newArchEnabled: true,
  splash: {
    image: "./assets/splash-icon.png",
    resizeMode: "contain",
    backgroundColor: "#0b1020",
  },
  ios: {
    supportsTablet: true,
    bundleIdentifier: "com.krishnachetan.locus",
  },
  android: {
    adaptiveIcon: {
      foregroundImage: "./assets/adaptive-icon.png",
      backgroundColor: "#0b1020",
    },
    edgeToEdgeEnabled: true,
    package: "com.krishnachetan.locus",
  },
  web: {
    favicon: "./assets/favicon.png",
  },
});
