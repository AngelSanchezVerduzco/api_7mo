# API del Sistema de Gestión Municipal

API backend desarrollada con NestJS para el sistema de gestión municipal de Querétaro.

## Descripción

Esta API proporciona endpoints para la gestión de:
- **Avisos**: Sistema de notificaciones y comunicados
- **Edificios**: Gestión de infraestructura municipal
- **Evidencias**: Documentación y archivos de respaldo
- **Tareas**: Sistema de asignación y seguimiento de actividades
- **Usuarios**: Gestión de usuarios del sistema

## Tecnologías utilizadas

- **NestJS**: Framework de Node.js para aplicaciones escalables
- **Drizzle ORM**: ORM moderno para TypeScript
- **Turso**: Base de datos SQLite distribuida
- **TypeScript**: Lenguaje de programación tipado
- **Jest**: Framework de testing

## Configuración del proyecto

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

```bash
# Copia el archivo de ejemplo
cp env.example .env

# Edita el archivo .env con tus credenciales de Turso
```

### 3. Configurar la base de datos

```bash
# Generar migraciones
npm run db:generate

# Aplicar migraciones
npm run db:push

# Abrir Drizzle Studio (opcional)
npm run db:studio
```

## Ejecutar el proyecto

```bash
# Modo desarrollo
npm run start:dev

# Modo producción
npm run start:prod

# Modo debug
npm run start:debug
```

## Testing

```bash
# Tests unitarios
npm run test

# Tests e2e
npm run test:e2e

# Cobertura de tests
npm run test:cov
```

## Scripts disponibles

- `npm run build` - Compilar el proyecto
- `npm run start` - Ejecutar en modo producción
- `npm run start:dev` - Ejecutar en modo desarrollo con hot-reload
- `npm run start:debug` - Ejecutar en modo debug
- `npm run lint` - Ejecutar ESLint
- `npm run format` - Formatear código con Prettier
- `npm run db:generate` - Generar migraciones de Drizzle
- `npm run db:push` - Aplicar migraciones a la base de datos
- `npm run db:studio` - Abrir Drizzle Studio

## Estructura del proyecto

```
src/
├── avisos/          # Módulo de avisos y notificaciones
├── edificios/       # Módulo de gestión de edificios
├── evidencias/      # Módulo de evidencias y documentos
├── tareas/          # Módulo de gestión de tareas
├── usuarios/        # Módulo de usuarios
├── database/        # Configuración de base de datos
└── app.module.ts    # Módulo principal de la aplicación
```

## Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la Licencia MIT.
