
/**
 * DARKER AI
 * Administrador de configuraciones de IA.
 */

import { validateConfig } from "./config-validator.js";

const configurations = new Map();

export function setConfig(providerId, config) {
  if (!providerId || typeof providerId !== "string") {
    throw new Error("Identificador de proveedor inválido.");
  }

  validateConfig(config);

  configurations.set(providerId, {
    ...config,
    updatedAt: new Date().toISOString()
  });

  return true;
}

export function getConfig(providerId) {
  const config = configurations.get(providerId);

  if (!config) {
    throw new Error("Configuración no encontrada.");
  }

  return { ...config };
}

export function deleteConfig(providerId) {
  return configurations.delete(providerId);
}

export function listConfigs() {
  return Array.from(configurations.keys());
}
