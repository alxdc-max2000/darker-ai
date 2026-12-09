
/**
 * DARKER AI
 * Enrutador central de inteligencia artificial.
 */

import {
  getAllProviders,
  getProvider,
  getProviderForTask
} from "../providers/provider-registry.js";

import {
  runProvider
} from "../providers/provider-interface.js";

/**
 * Devuelve los proveedores disponibles.
 */
export function listAvailableProviders() {
  return getAllProviders();
}

/**
 * Selecciona el proveedor y ejecuta la tarea.
 */
export async function routeAIRequest(request, env) {
  if (!request || !request.task) {
    throw new Error("La solicitud no contiene una tarea.");
  }

  const provider = request.providerId
    ? getProvider(request.providerId)
    : getProviderForTask(request.task);

  return await runProvider(provider, request, env);
}
