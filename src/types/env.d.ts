// Extend the Window interface so TypeScript knows about the runtime config object
interface AppConfig {
  API_BASE_URL: string;
}

declare global {
  interface Window {
    __APP_CONFIG__?: AppConfig;
  }
}

export {};

