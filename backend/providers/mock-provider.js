
/**
 * DARKER AI
 * Proveedor simulado para pruebas.
 */

export const mockProvider = {
  id: "mock-provider",
  name: "DARKER AI Mock Provider",

  capabilities: [
    "chat",
    "image",
    "image-edit"
  ],

  async generate(request, env) {
    return {
      success: true,
      provider: this.id,
      task: request.task,
      message: "Proveedor de prueba ejecutado correctamente.",
      prompt: request.prompt || ""
    };
  }
};
