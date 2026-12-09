
/**
 * DARKER AI
 * Selector inteligente de modelos.
 */

import {
  getAllModels,
  getModel
} from "./model-registry.js";

export function selectModel(task, preferredModelId = null) {
  if (preferredModelId) {
    const preferredModel = getModel(preferredModelId);

    if (!preferredModel.capabilities.includes(task)) {
      throw new Error(
        "El modelo seleccionado no admite esta tarea."
      );
    }

    return preferredModel;
  }

  const availableModels = getAllModels();

  const selected = availableModels.find(
    model => model.capabilities.includes(task)
  );

  if (!selected) {
    throw new Error(
      "No hay modelos disponibles para esta tarea."
    );
  }

  return getModel(selected.id);
}
