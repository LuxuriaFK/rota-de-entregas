import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "br.com.driveentregasbr.app",
  appName: "DRIVE ENTREGAS BR",
  webDir: ".output/public",
  android: {
    allowMixedContent: false,
    backgroundColor: "#080e18",
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 0,
      backgroundColor: "#080e18",
      showSpinner: false,
    },
  },
};

export default config;
