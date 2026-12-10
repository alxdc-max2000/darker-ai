
/**
 * DARKER AI
 * Validador de solicitudes de IA.
 */

const ALLOWED_TASKS = [
  "chat",
  "image",
  "image-edit"
];

export function validateAIRequest(request) {
  if (
    !request ||
    typeof request !== "object" ||
    Array.isArray(request)
  ) {
    throw new Error("Solicitud inválida.");
  }

  if (!ALLOWED_TASKS.includes(request.task)) {
    throw new Error("Tipo de tarea no permitido.");
  }

  if (
    request.prompt !== undefined &&
    typeof request.prompt !== "string"
  ) {
    throw new Error("El prompt debe ser texto.");
  }

  if (request.prompt && request.prompt.length > 5000) {
    throw new Error("El prompt supera el límite permitido.");
  }

  if (
    request.providerId !== undefined &&
    (
      typeof request.providerId !== "string" ||
      request.providerId.length > 100
    )
  ) {
    throw new Error("Identificador de proveedor inválido.");
  }

  return true;
}
