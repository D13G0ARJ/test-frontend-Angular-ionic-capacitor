import type { CapacitorConfig } from '@capacitor/cli';

const serverUrl = process.env['CAP_SERVER_URL'];

const config: CapacitorConfig = {
  appId: 'com.unifema.gestinity',
  appName: 'Gestinity 4.0',
  webDir: 'www',
  ...(serverUrl
    ? {
        server: {
          url: serverUrl,
          cleartext: true,
        },
      }
    : {}),
};

export default config;
