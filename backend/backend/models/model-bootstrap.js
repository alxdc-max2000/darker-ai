
/**
 * DARKER AI
 * Inicializador del Model Hub.
 */

import { ModelManager } from "./model-manager.js";
import { mockModel } from "./mock-model.js";

let initialized = false;

export function initializeModels() {
  if (!initialized) {
    ModelManager.register(mockModel);
    initialized = true;
  }

  return ModelManager.list();
}
