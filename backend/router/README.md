
# DARKER AI - AI Router

## Objetivo
Administrar y distribuir las solicitudes hacia los diferentes proveedores de inteligencia artificial.

## Funciones principales

- Seleccionar el proveedor adecuado.
- Seleccionar modelos disponibles.
- Distribuir solicitudes.
- Gestionar errores de conexión.
- Permitir cambiar de modelo.
- Preparar futuras integraciones.

## Módulos compatibles

- Image Studio
- AI Chat
- Video Studio
- Audio Studio
- Document AI
- Code Lab

## Arquitectura

Los módulos enviarán sus solicitudes al AI Router.

El Router seleccionará el proveedor y devolverá el resultado al módulo correspondiente.

## Seguridad

Todas las solicitudes pasarán por el backend.

Las claves API nunca estarán expuestas al frontend.

## Estado
Arquitectura inicial en desarrollo.
