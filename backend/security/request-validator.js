
/**
 * DARKER AI
 * Validador de solicitudes de IA.
 */

const ALLOWED_TASKS = [
  "chat",
  "image",
  "image-edit"
];

const ALLOWED_FIELDS = [
  "task",
  "prompt",
  "providerId"
];

export function validateAIRequest(request) {
  if (
    !request ||
    typeof request !== "object" ||
    Array.isArray(request)
  ) {
    throw new Error("Solicitud inválida.");
  }

  const unknownFields = Object.keys(request).filter(
    field => !ALLOWED_FIELDS.includes(field)
  );

  if (unknownFields.length > 0) {
    throw new Error("La solicitud contiene campos no permitidos.");
  }

  if (!ALLOWED_TASKS.includes(request.task)) {
    throw new Error("Tipo de tarea no permitido.");
  }

  if (
    typeof request.prompt !== "string" ||
    request.prompt.trim().length === 0
  ) {
    throw new Error("Debes proporcionar un prompt válido.");
  }

  if (request.prompt.length > 5000) {
    throw new Error("El prompt supera el límite permitido.");
  }

  if (
    request.providerId !== undefined &&
    (
      typeof request.providerId !== "string" ||
      request.providerId.trim().length === 0 ||
      request.providerId.length > 100
    )
  ) {
    throw new Error("Identificador de proveedor inválido.");
  }

  return true;
}
