
/**
 * DARKER AI
 * Registro central de proveedores.
 */

import { mockProvider } from "./mock-provider.js";
import { validateProvider } from "./provider-interface.js";

const providers = [
  mockProvider
];

export function getAllProviders() {
  return providers.map(provider => ({
    id: provider.id,
    name: provider.name,
    capabilities: provider.capabilities
  }));
}

export function getProvider(providerId) {
  const provider = providers.find(
    item => item.id === providerId
  );

  if (!provider) {
    throw new Error("Proveedor no encontrado.");
  }

  validateProvider(provider);

  return provider;
}

export function getProviderForTask(task) {
  const provider = providers.find(
    item => item.capabilities.includes(task)
  );

  if (!provider) {
    throw new Error("No hay proveedores disponibles para esta tarea.");
  }

  validateProvider(provider);

  return provider;
}
