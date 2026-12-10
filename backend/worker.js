
/**
 * DARKER AI
 * Backend principal - Cloudflare Workers
 */

import { executeAI } from "./router/router-service.js";
import { getAllProviders } from "./providers/provider-registry.js";
import { initializeModels } from "./models/model-bootstrap.js";
import { initializeConfig } from "./ai-config/config-bootstrap.js";
import { validateAIRequest } from "./security/request-validator.js";

const MAX_REQUEST_SIZE = 100000;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization"
};

function response(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json"
    }
  });
}

// Lee el cuerpo sin superar el límite establecido.
async function readLimitedBody(request, maxSize) {
  if (!request.body) {
    throw new Error("La solicitud está vacía.");
  }

  const reader = request.body.getReader();
  const chunks = [];
  let totalSize = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      totalSize += value.byteLength;

      if (totalSize > maxSize) {
        await reader.cancel();
        throw new Error("La solicitud supera el tamaño permitido.");
      }

      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const result = new Uint8Array(totalSize);
  let offset = 0;

  for (const chunk of chunks) {
    result.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return new TextDecoder().decode(result);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders
      });
    }

    if (url.pathname === "/api/health" && request.method === "GET") {
      return response({
        name: "DARKER AI",
        status: "online",
        version: "1.0.0"
      });
    }

    if (url.pathname === "/api/models" && request.method === "GET") {
      return response({
        models: getAllProviders(),
        message: "Proveedores registrados en DARKER AI."
      });
    }

    if (url.pathname === "/api/model-hub" && request.method === "GET") {
      return response({
        models: initializeModels(),
        message: "Model Hub de DARKER AI operativo."
      });
    }

    if (url.pathname === "/api/config" && request.method === "GET") {
      return response({
        config: initializeConfig(),
        message: "Configuración de DARKER AI cargada correctamente."
      });
    }

    if (url.pathname === "/api/ai" && request.method !== "POST") {
      return response({
        success: false,
        error: "Método no permitido. Utiliza POST."
      }, 405);
    }

    if (url.pathname === "/api/ai" && request.method === "POST") {
      try {
        const contentLength = Number(
          request.headers.get("Content-Length") || 0
        );

        if (
          Number.isFinite(contentLength) &&
          contentLength > MAX_REQUEST_SIZE
        ) {
          return response({
            success: false,
            error: "La solicitud supera el tamaño permitido."
          }, 413);
        }

        const requestDataText = await readLimitedBody(
          request,
          MAX_REQUEST_SIZE
        );

        let requestData;

        try {
          requestData = JSON.parse(requestDataText);
        } catch {
          return response({
            success: false,
            error: "El formato JSON no es válido."
          }, 400);
        }

        validateAIRequest(requestData);

        const result = await executeAI(requestData, env);

        return response(result, result.success ? 200 : 400);

      } catch (error) {
        const tooLarge = error.message.includes("supera el tamaño");

        return response({
          success: false,
          error: error.message || "No se pudo procesar la solicitud."
        }, tooLarge ? 413 : 400);
      }
    }

    return response({
      error: "Ruta no encontrada",
      application: "DARKER AI"
    }, 404);
  }
};
