import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.gastoclaro.app',
  appName: 'Lunumia',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  plugins: {
    SplashScreen: {
      backgroundColor: '#050816',
      androidSplashResourceName: 'splash_centered',
      androidScaleType: 'CENTER_INSIDE',
      launchAutoHide: true,
      launchFadeOutDuration: 200,
    },
  },
}

export default config
