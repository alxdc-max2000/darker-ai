
/**
 * DARKER AI
 * Backend principal - Cloudflare Workers
 */

import { executeAI } from "./router/router-service.js";
import { getAllProviders } from "./providers/provider-registry.js";
import { initializeModels } from "./models/model-bootstrap.js";
import { initializeConfig } from "./ai-config/config-bootstrap.js";
import { validateAIRequest } from "./security/request-validator.js";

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
const contentLength = Number(request.headers.get("Content-Length") || 0);

if (contentLength > 100000) {
  return response({
    success: false,
    error: "La solicitud supera el tamaño permitido."
  }, 413);
}
        const requestData = await request.json();

        validateAIRequest(requestData);

        const result = await executeAI(requestData, env);

        return response(result, result.success ? 200 : 400);

      } catch (error) {
        return response({
          success: false,
          error: error.message || "No se pudo procesar la solicitud."
        }, 400);
      }
    }

    return response({
      error: "Ruta no encontrada",
      application: "DARKER AI"
    }, 404);
  }
};
