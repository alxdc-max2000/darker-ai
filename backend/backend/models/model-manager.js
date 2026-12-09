
/**
 * DARKER AI
 * Administrador central del Model Hub.
 */

import {
  registerModel,
  getAllModels,
  getModel
} from "./model-registry.js";

import {
  selectModel
} from "./model-selector.js";

export const ModelManager = {
  register(model) {
    return registerModel(model);
  },

  list() {
    return getAllModels();
  },

  find(modelId) {
    return getModel(modelId);
  },

  select(task, preferredModelId = null) {
    return selectModel(task, preferredModelId);
  }
};
