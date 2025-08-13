// Extend the Window interface to include our custom properties
declare interface Window {
  deferredPrompt: any; // For PWA installation
  workbox: any; // For Workbox service worker
}

// Add type definitions for the Web App Manifest
declare module '*.webmanifest' {
  const content: any;
  export default content;
}

// Add type definitions for environment variables
declare namespace NodeJS {
  interface ProcessEnv {
    NODE_ENV: 'development' | 'production' | 'test';
    PUBLIC_URL: string;
    REACT_APP_API_URL?: string;
    REACT_APP_GA_TRACKING_ID?: string;
    REACT_APP_FIREBASE_CONFIG?: string;
  }
}

// Add type definitions for service worker messages
declare interface ServiceWorkerMessageEvent extends MessageEvent {
  data: {
    type: string;
    [key: string]: any;
  };
}

// Add type definitions for PWA installation
declare interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}
