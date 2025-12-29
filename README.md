# SinVello! Inventario - PWA

**Versión Progressive Web App** del sistema de gestión de inventario para franquicias SinVello.

![SinVello Logo](https://pedidos.sinvelloporlaser.es/wp-content/uploads/2025/03/logo.avif)

## Características PWA

Esta versión incluye todas las funcionalidades de la versión web más:

| Característica | Descripción |
|----------------|-------------|
| **Instalable** | Se puede instalar como app nativa en iOS y Android |
| **Offline** | Funciona sin conexión a internet (modo lectura) |
| **Notificaciones** | Preparado para notificaciones push |
| **Actualizaciones** | Se actualiza automáticamente en segundo plano |
| **Acceso rápido** | Atajos directos a Inventario y Movimientos |

## Instalación en dispositivos

### iPhone / iPad (iOS)

1. Abre **Safari** y ve a la URL de la app
2. Pulsa el botón **Compartir** (icono de cuadrado con flecha)
3. Selecciona **"Añadir a pantalla de inicio"**
4. Pulsa **"Añadir"**

### Android

1. Abre **Chrome** y ve a la URL de la app
2. Aparecerá un banner de instalación automáticamente
3. O pulsa el menú (⋮) → **"Instalar aplicación"**

### Escritorio (Chrome/Edge)

1. Abre la URL de la app
2. Haz clic en el icono de instalación en la barra de direcciones
3. Confirma la instalación

---

## Sistema de Autenticación por Roles

| Rol | Acceso |
|-----|--------|
| **CENTRAL** | Todas las franquicias, gestión de usuarios y franquicias |
| **FRANQUICIADO** | Solo su franquicia, dashboard y reportes |
| **TECNICO** | Solo inventario de su franquicia (registrar consumo/reposición) |

## Stack Tecnológico

| Capa | Tecnología |
|------|------------|
| Frontend | Next.js 16 + TypeScript + React 19 |
| Estilos | Tailwind CSS 4 + Colores corporativos SinVello |
| Backend | Next.js API Routes |
| Base de datos | PostgreSQL (Neon serverless) |
| ORM | Prisma 5 |
| Autenticación | NextAuth.js v5 |
| Gráficos | Recharts |
| **PWA** | Service Worker + Web App Manifest |

## Archivos PWA

```
public/
├── manifest.json          # Configuración PWA
├── sw.js                  # Service Worker
├── favicon.png            # Favicon
└── icons/
    ├── icon-72x72.png
    ├── icon-192x192.png
    ├── icon-512x512.png
    └── apple-touch-icon.png

src/components/pwa/
├── ServiceWorkerRegistration.tsx  # Registro del SW
└── InstallPrompt.tsx              # Prompt de instalación iOS/Android
```

## Usuarios de Prueba

| Email | Contraseña | Rol | Franquicia |
|-------|------------|-----|------------|
| admin@sinvello.es | sinvello2024 | CENTRAL | Todas |
| madrid@sinvello.es | sinvello2024 | FRANQUICIADO | Madrid |
| barcelona@sinvello.es | sinvello2024 | FRANQUICIADO | Barcelona |
| tecnico.madrid@sinvello.es | sinvello2024 | TECNICO | Madrid |

## Variables de Entorno

```env
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="..."
NEXTAUTH_URL="https://sinvello-inventario-pwa.vercel.app"
WEBHOOK_API_KEY="..."
```

## Desarrollo Local

```bash
# Instalar dependencias
npm install

# Generar iconos PWA (opcional, ya incluidos)
node scripts/generate-icons.js
node scripts/convert-icons.js

# Iniciar servidor
npm run dev

# Build de producción
npm run build
```

---

**SinVello!** - Centros de depilación láser
