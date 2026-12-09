
# DARKER AI - Backend Testing

## Objetivo
Verificar que el backend responda correctamente antes de conectar proveedores de inteligencia artificial.

## Rutas disponibles

### 1. Health Check
GET /api/health

Respuesta esperada:
- name: DARKER AI
- status: online
- version: 1.0.0

### 2. Lista de modelos
GET /api/models

Respuesta esperada:
- models: lista vacía inicialmente.
- message: indica que los proveedores todavía no están conectados.

### 3. Ruta inexistente
GET /api/otra-ruta

Respuesta esperada:
- Código HTTP: 404.
- Mensaje: Ruta no encontrada.

## Seguridad
- No guardar claves API en el frontend.
- No publicar contraseñas ni tokens.
- Configurar autenticación y límites de uso antes de abrir el servicio al público.

## Estado actual
Backend inicial creado.
Pruebas documentadas.
Proveedores de IA pendientes de conexión.

