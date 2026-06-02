# EduTask Todo Mobile

Aplicacion movil de gestion de tareas desarrollada con React Native y Expo. Permite registrar usuarios, iniciar sesion, crear listas de tareas, administrar tareas, completar pendientes, buscar por filtros y cerrar sesion.

El frontend consume un backend propio deployado en Railway y protege las peticiones usando Firebase Authentication. El token de Firebase se envia al backend como `Authorization: Bearer <token>` mediante interceptors de Axios.

## Tecnologias Utilizadas

- Expo SDK 56
- React Native
- Expo Router
- TypeScript
- Firebase Authentication
- Axios
- NativeWind
- Gluestack UI
- Railway para el backend

## Funcionalidades

- Login con Firebase Authentication.
- Registro de usuarios.
- Persistencia de sesion.
- Proteccion basica de rutas.
- Home con listas de tareas.
- CRUD de listas.
- Detalle de lista con tareas y progreso.
- CRUD de tareas.
- Completar y reabrir tareas desde checkbox.
- Busqueda por texto, prioridad, estado y fecha.
- Calendario popup para seleccionar fechas.
- Profile / About con informacion del usuario y estadisticas.
- Logout funcional.
- Manejo visual de errores y estados de carga.
- Componentes reutilizables.
- Conexion a backend deployado.

## Estructura Del Proyecto

```txt
src/
  app/             Pantallas y rutas con Expo Router
  components/      Componentes reutilizables
  constants/       Colores, opciones e informacion fija
  contexts/        AuthProvider y estado global de sesion
  hooks/           Hooks personalizados
  services/        Axios, Firebase y servicios HTTP
  types/           Tipos TypeScript
```

## Instalacion

Requisitos recomendados:

- Node.js 22.13 o superior
- Yarn
- Expo CLI mediante `npx expo`
- Expo Go, emulador Android, simulador iOS o navegador web

Instalar dependencias:

```bash
yarn install
```

## Variables De Entorno

Crear un archivo `.env` en la raiz del proyecto con estas variables:

```env
EXPO_PUBLIC_API_URL=https://todo-production-11ab.up.railway.app
EXPO_PUBLIC_FIREBASE_API_KEY=tu_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=tu_auth_domain
EXPO_PUBLIC_FIREBASE_PROJECT_ID=tu_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=tu_storage_bucket
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=tu_messaging_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=tu_app_id
EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID=tu_measurement_id
```

Notas:

- `EXPO_PUBLIC_API_URL` apunta al backend deployado.
- Las variables `EXPO_PUBLIC_FIREBASE_*` corresponden a la configuracion web del proyecto Firebase.
- Si se cambia el `.env`, reiniciar Expo con cache limpia.

## Como Ejecutar El Proyecto

Iniciar Expo:

```bash
yarn start
```

Iniciar con cache limpia:

```bash
npx expo start -c
```

Ejecutar en Android:

```bash
yarn android
```

Ejecutar en iOS:

```bash
yarn ios
```

Ejecutar en web:

```bash
yarn web
```

## Links Deployados

Backend en Railway:

```txt
https://todo-production-11ab.up.railway.app
```

No se incluye deploy web porque el proyecto web era opcional y no fue desarrollado para esta entrega.

## Usuarios De Prueba

La aplicacion permite crear usuarios desde la pantalla de registro.

Para probar:

1. Abrir la app.
2. Entrar a `Create one`.
3. Registrar nombre, correo y una contrasena valida.
4. Iniciar sesion con ese usuario.

Requisitos de contrasena:

- Minimo 8 caracteres.
- Una letra mayuscula.
- Un numero.
- Un caracter especial.

## Flujo Recomendado Para Evaluacion

1. Registrar usuario o iniciar sesion.
2. Crear una lista.
3. Editar la lista.
4. Crear una tarea dentro de la lista.
5. Editar la tarea.
6. Completar la tarea desde el checkbox.
7. Buscar tareas o listas desde Search.
8. Eliminar una tarea.
9. Eliminar una lista.
10. Revisar Profile / About.
11. Cerrar sesion.

## Validacion Tecnica

Verificar TypeScript:

```bash
yarn tsc --noEmit
```

Lint:

```bash
yarn lint
```

## Backend

El backend debe permanecer activo durante la evaluacion porque el frontend consume sus endpoints para:

- Login/register sincronizado con Firebase.
- Listas de tareas.
- Tareas.
- Busqueda.
- Autorizacion mediante token.

URL del backend:

```txt
https://todo-production-11ab.up.railway.app
```