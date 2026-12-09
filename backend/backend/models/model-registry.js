
/**
 * DARKER AI
 * Registro central de modelos.
 */

const models = [];

export function registerModel(model) {
  if (!model || !model.id || !model.providerId) {
    throw new Error("Configuración de modelo inválida.");
  }

  const exists = models.some(
    item => item.id === model.id
  );

  if (exists) {
    throw new Error("El modelo ya está registrado.");
  }

  models.push(model);

  return model;
}

export function getAllModels() {
  return models.map(model => ({
    id: model.id,
    name: model.name,
    providerId: model.providerId,
    capabilities: model.capabilities
  }));
}

export function getModel(modelId) {
  const model = models.find(
    item => item.id === modelId
  );

  if (!model) {
    throw new Error("Modelo no encontrado.");
  }

  return model;
}
