
/**
 * DARKER AI
 * Configuraciones predeterminadas.
 */

export const DEFAULT_AI_CONFIG = {
  application: "DARKER AI",

  environment: "development",

  defaultProvider: "mock-provider",

  defaultModel: "darker-mock-model",

  enabledCapabilities: [
    "chat",
    "image",
    "image-edit"
  ],

  settings: {
    temperature: 0.7,
    maxOutputTokens: 2048,
    timeoutMs: 30000
  }
};

export function getDefaultConfig() {
  return structuredClone(DEFAULT_AI_CONFIG);
}
