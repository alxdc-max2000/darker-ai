
/**
 * DARKER AI
 * Interfaz común para proveedores de IA.
 */

export const SUPPORTED_TASKS = [
  "chat",
  "image",
  "image-edit",
  "video",
  "audio"
];

/**
 * Comprueba que un proveedor cumpla
 * con la estructura requerida.
 */
export function validateProvider(provider) {
  if (!provider || typeof provider !== "object") {
    throw new Error("Proveedor inválido.");
  }

  if (!provider.id || !provider.name) {
    throw new Error("Faltan datos del proveedor.");
  }

  if (!Array.isArray(provider.capabilities)) {
    throw new Error("Faltan las capacidades del proveedor.");
  }

  if (typeof provider.generate !== "function") {
    throw new Error("Falta la función generate().");
  }

  return true;
}

/**
 * Ejecuta una tarea mediante el proveedor elegido.
 */
export async function runProvider(provider, request, env) {
  validateProvider(provider);

  if (!request || !SUPPORTED_TASKS.includes(request.task)) {
    throw new Error("Tipo de tarea no compatible.");
  }

  if (!provider.capabilities.includes(request.task)) {
    throw new Error("El proveedor no admite esta tarea.");
  }

  return await provider.generate(request, env);
}
