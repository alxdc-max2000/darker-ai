
/**
 * DARKER AI
 * Validador de configuraciones.
 */

export const CONFIG_TYPES = [
  "chat",
  "image",
  "image-edit",
  "video",
  "audio",
  "code",
  "translation"
];

export function validateConfig(config) {
  if (!config || typeof config !== "object" || Array.isArray(config)) {
    throw new Error("Configuración inválida.");
  }

  if (config.capabilities !== undefined) {
    if (!Array.isArray(config.capabilities)) {
      throw new Error("Las capacidades deben ser una lista.");
    }

    const invalid = config.capabilities.some(
      item => !CONFIG_TYPES.includes(item)
    );

    if (invalid) {
      throw new Error("Hay capacidades no compatibles.");
    }
  }

  return true;
}
