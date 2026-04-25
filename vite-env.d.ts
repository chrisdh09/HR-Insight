/// <reference types="vite/client" />

declare global {
  interface ImportMetaEnv {
    readonly VITE_API_URL?: string;
    readonly VITE_GROQ_API_KEY?: string;
    readonly VITE_DISABLE_AI?: string;
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }
}

export {};