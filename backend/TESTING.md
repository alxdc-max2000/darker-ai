
# DARKER AI - Backend Testing

## Objetivo
Verificar que el backend responda correctamente antes de conectar proveedores reales de inteligencia artificial.

## Rutas disponibles

### 1. Health Check
GET /api/health

Respuesta esperada:
- name: DARKER AI
- status: online
- version: 1.0.0

### 2. Lista de proveedores
GET /api/models

Respuesta esperada:
- models: lista de proveedores registrados.
- Incluye DARKER AI Mock Provider.
- message: Proveedores registrados en DARKER AI.

### 3. Model Hub
GET /api/model-hub

Respuesta esperada:
- models: lista de modelos registrados.
- Incluye DARKER AI Mock Model.
- message: Model Hub de DARKER AI operativo.

### 4. Ejecución de tareas de IA
POST /api/ai

Tareas de prueba admitidas:
- chat
- image
- image-edit

El proveedor simulado devuelve una respuesta de prueba. No genera imágenes reales ni utiliza modelos externos.

### 5. Ruta inexistente
GET /api/otra-ruta

Respuesta esperada:
- Código HTTP: 404.
- Mensaje: Ruta no encontrada.

## Seguridad
- No guardar claves API en el frontend.
- No publicar contraseñas ni tokens.
- Configurar autenticación y límites de uso antes de abrir el servicio al público.
- Restringir CORS antes de producción.

## Estado actual
Backend inicial creado.
Sistema de proveedores registrado.
Proveedor simulado disponible.
Model Hub integrado en el código.
Pruebas documentadas.
Proveedores reales pendientes de conexión.
