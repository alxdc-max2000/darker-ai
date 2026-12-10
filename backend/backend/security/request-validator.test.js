
import { validateAIRequest } from "./request-validator.js";

const tests = [
  {
    name: "Acepta una solicitud de chat",
    request: { task: "chat", prompt: "Hola" },
    expected: true
  },
  {
    name: "Acepta una solicitud de imagen",
    request: { task: "image", prompt: "Un paisaje" },
    expected: true
  },
  {
    name: "Rechaza una tarea no permitida",
    request: { task: "audio", prompt: "Hola" },
    expected: false
  },
  {
    name: "Rechaza un prompt vacío",
    request: { task: "chat", prompt: " " },
    expected: false
  },
  {
    name: "Rechaza campos desconocidos",
    request: { task: "chat", prompt: "Hola", extra: "x" },
    expected: false
  },
  {
    name: "Rechaza un prompt demasiado largo",
    request: { task: "chat", prompt: "a".repeat(5001) },
    expected: false
  },
  {
    name: "Rechaza un proveedor vacío",
    request: { task: "chat", prompt: "Hola", providerId: " " },
    expected: false
  }
];

let passed = 0;

for (const test of tests) {
  let actual;

  try {
    validateAIRequest(test.request);
    actual = true;
  } catch {
    actual = false;
  }

  const success = actual === test.expected;

  if (success) passed++;

  console.log(
    `${success ? "CORRECTO" : "ERROR"}: ${test.name}`
  );
}

console.log(`Resultado: ${passed}/${tests.length} pruebas superadas.`);
