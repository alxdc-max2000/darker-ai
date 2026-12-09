
/* DARKER AI - Image Studio */

const DarkerAI = {
  name: "DARKER AI",
  version: "1.1.0",

  init() {
    console.log("DARKER AI iniciado.");

    this.setupImageStudio();
  },

  setupImageStudio() {
    const prompt = document.getElementById("prompt");
    const imageInput = document.getElementById("imageInput");
    const imagePreview = document.getElementById("imagePreview");
    const generateButton = document.getElementById("generateButton");
    const editButton = document.getElementById("editButton");
    const status = document.getElementById("status");

    if (!prompt || !imageInput || !imagePreview ||
        !generateButton || !editButton || !status) {
      console.error("No se encontraron todos los controles.");
      return;
    }

    let previewUrl = null;

    imageInput.addEventListener("change", () => {
      const file = imageInput.files[0];

      if (!file) return;

      if (!file.type.startsWith("image/")) {
        status.textContent = "Selecciona un archivo de imagen válido.";
        imageInput.value = "";
        return;
      }

      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }

      previewUrl = URL.createObjectURL(file);
      imagePreview.src = previewUrl;
      imagePreview.hidden = false;

      status.textContent = "Imagen cargada correctamente.";
    });

    generateButton.addEventListener("click", () => {
      if (!prompt.value.trim()) {
        status.textContent = "Primero escribe una descripción.";
        return;
      }

      status.textContent =
        "Descripción preparada. Motor de generación pendiente de conexión.";
    });

    editButton.addEventListener("click", () => {
      if (!imageInput.files.length) {
        status.textContent = "Primero selecciona una imagen.";
        return;
      }

      if (!prompt.value.trim()) {
        status.textContent = "Describe qué deseas modificar.";
        return;
      }

      status.textContent =
        "Imagen y descripción preparadas. Motor de edición pendiente.";
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  DarkerAI.init();
});
