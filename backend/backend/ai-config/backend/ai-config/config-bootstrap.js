
/**
 * DARKER AI
 * Inicializador de configuraciones.
 */

import { setConfig, getConfig } from "./config-manager.js";
import { getDefaultConfig } from "./config-defaults.js";

let initialized = false;

export function initializeConfig() {
  if (!initialized) {
    setConfig("mock-provider", getDefaultConfig());
    initialized = true;
  }

  return getConfig("mock-provider");
}
