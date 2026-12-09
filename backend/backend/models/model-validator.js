
/**
 * DARKER AI
 * Validador de configuraciones de modelos.
 */

export const MODEL_CAPABILITIES = [
  "chat",
  "image",
  "image-edit",
  "video",
  "audio",
  "code",
  "translation"
];

export function validateModel(model) {
  if (!model || typeof model !== "object") {
    throw new Error("Modelo inválido.");
  }

  if (!model.id || !model.name || !model.providerId) {
    throw new Error("Faltan datos obligatorios del modelo.");
  }

  if (!Array.isArray(model.capabilities)) {
    throw new Error("Las capacidades deben ser una lista.");
  }

  if (model.capabilities.length === 0) {
    throw new Error("El modelo debe tener al menos una capacidad.");
  }

  const unsupported = model.capabilities.some(
    capability => !MODEL_CAPABILITIES.includes(capability)
  );

  if (unsupported) {
    throw new Error("El modelo contiene capacidades no compatibles.");
  }

  return true;
}
