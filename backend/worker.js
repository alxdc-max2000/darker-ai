
/**
 * DARKER AI - Backend Entry Point
 * Cloudflare Workers
 */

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

    if (url.pathname === "/api/health") {
      return response({
        name: "DARKER AI",
        status: "online",
        version: "1.0.0"
      });
    }

    if (url.pathname === "/api/models") {
      return response({
        models: [],
        message: "Los proveedores todavía no están conectados."
      });
    }

    return response({
      error: "Ruta no encontrada",
      application: "DARKER AI"
    }, 404);
  }
};
