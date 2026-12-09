
/* DARKER AI - Aplicación principal */

const DarkerAI = {
  name: "DARKER AI",
  version: "1.0.0",

  init() {
    console.log("DARKER AI iniciado correctamente.");
  },

  notify(message) {
    alert(message);
  }
};

document.addEventListener("DOMContentLoaded", () => {
  DarkerAI.init();
});
