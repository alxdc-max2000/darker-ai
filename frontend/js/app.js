
/* DARKER AI - Core System */

const DarkerAI = {
  name: "DARKER AI",
  version: "1.0.0",

  init() {
    console.log("DARKER AI iniciado.");

    const startButton = document.getElementById("startButton");

    if (startButton) {
      startButton.addEventListener("click", () => {
        this.notify("Bienvenido a DARKER AI. Sistema iniciado.");
      });
    }
  },

  notify(message) {
    alert(message);
  }
};

document.addEventListener("DOMContentLoaded", () => {
  DarkerAI.init();
});
