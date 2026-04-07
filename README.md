# Clean Architecture Backend - Node.js

Proyecto educativo que ejemplifica:
- Clean Architecture (capas separadas)
- Bajo acoplamiento y alta cohesión
- Dependency Inversion Principle (DIP)
- Programación Orientada a Objetos (OOP)
- Switch entre PostgreSQL y MongoDB

## Setup

### Pasos completados (Fase 1):
✅ package.json creado con dependencias
✅ .env configurado (DB_TYPE=postgresql por defecto)
✅ setup.bat para crear estructura de carpetas

### Próximos pasos:
1. Ejecutar `setup.bat` para crear directorios
2. Ejecutar `npm install` para instalar dependencias
3. Implementar Domain Layer (Entity User)
4. Implementar Infrastructure Layer (Repositories)
5. Implementar Application Layer (Use Cases)
6. Implementar Presentation Layer (Controller + Routes)
7. Configurar DI Container
8. Pruebas con ambas BDs

## Estructura de Carpetas

```
src/
├── domain/                 # Entities (sin dependencias externas)
├── application/           # Use Cases (lógica de negocio)
├── infrastructure/        # BD, Controllers, Routes
│   ├── database/         # Repositories
│   ├── web/             # Controllers, Routes
│   └── config/          # Configuración BD
├── di/                   # Dependency Injection
├── app.js               # Express App
└── index.js            # Entry Point
```

## Variables de Entorno

- `DB_TYPE`: "postgresql" o "mongodb"
- PostgreSQL: DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD
- MongoDB: MONGODB_URI

## Stack

- Node.js + Express.js
- Sequelize (PostgreSQL ORM)
- Mongoose (MongoDB ODM)
- Joi (Validación)
- dotenv (Configuración)
# mysolidapp
