
import test from "node:test";
import assert from "node:assert/strict";

import { validateAIRequest } from "./request-validator.js";

test("Acepta una solicitud de chat", () => {
  assert.equal(
    validateAIRequest({ task: "chat", prompt: "Hola" }),
    true
  );
});

test("Acepta una solicitud de imagen", () => {
  assert.equal(
    validateAIRequest({ task: "image", prompt: "Un paisaje" }),
    true
  );
});

test("Rechaza una tarea no permitida", () => {
  assert.throws(
    () => validateAIRequest({ task: "audio", prompt: "Hola" }),
    /Tipo de tarea no permitido/
  );
});

test("Rechaza un prompt vacío", () => {
  assert.throws(
    () => validateAIRequest({ task: "chat", prompt: " " }),
    /prompt válido/
  );
});

test("Rechaza campos desconocidos", () => {
  assert.throws(
    () => validateAIRequest({
      task: "chat",
      prompt: "Hola",
      extra: "x"
    }),
    /campos no permitidos/
  );
});

test("Rechaza un prompt de más de 5000 caracteres", () => {
  assert.throws(
    () => validateAIRequest({
      task: "chat",
      prompt: "a".repeat(5001)
    }),
    /supera el límite permitido/
  );
});

test("Rechaza un proveedor vacío", () => {
  assert.throws(
    () => validateAIRequest({
      task: "chat",
      prompt: "Hola",
      providerId: " "
    }),
    /Identificador de proveedor inválido/
  );
});
