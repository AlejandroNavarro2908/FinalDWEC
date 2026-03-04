# 🍽️ Recipe Finder App - Guía de Proyecto

Esta aplicación es un buscador de recetas moderno y de alto rendimiento, construido como una **Single Page Application (SPA)** utilizando **React** y **TypeScript**.

## 🚀 Propósito del Proyecto
El objetivo es permitir a los usuarios buscar recetas de todo el mundo, filtrarlas por categoría o país, ver detalles minuciosos de preparación y guardar sus favoritas para verlas más tarde.

---

## 🏗️ Arquitectura y "El Porqué" de las Decisiones

### 1. Atomic Design (Diseño Atómico)
Hemos organizado la interfaz siguiendo la metodología de **Atomic Design**. Esto nos permite:
- **Reutilización**: Los componentes pequeños ("átomos") se usan en múltiples lugares.
- **Escalabilidad**: Es fácil añadir nuevas funcionalidades sin romper lo existente.
- **Consistencia**: Asegura que todos los elementos (botones, inputs) tengan el mismo aspecto.

### 2. TypeScript
Se ha utilizado TypeScript para garantizar la **seguridad de tipos**. Esto evita errores comunes en tiempo de ejecución al asegurar que los datos que fluyen por la app (como las recetas de la API) coincidan con lo que los componentes esperan.

### 3. Servicios Centralizados
Toda la lógica de comunicación con **TheMealDB** está encapsulada en `src/services/api.ts`. Esto separa la lógica de negocio de la interfaz de usuario, facilitando el mantenimiento.

---

## 📁 Estructura del Proyecto: Paso a Paso

### 1. El Núcleo (`src/`)
- `main.tsx`: El punto de entrada que renderiza la aplicación.
- `App.tsx`: Define el enrutamiento global (`react-router-dom`). Aquí se decide qué página mostrar según la URL.

### 2. Diseño de Componentes (`src/components/`)
- **Atomic (Átomos)**: Componentes base.
  - `Button`: Botón estilizado reutilizable.
  - `Input`: Campo de texto base.
  - `Loader`: Animación de carga.
- **Molecular (Moléculas)**: Grupos de átomos con una función sencilla.
  - `SearchBar`: Combina un input y la lógica de búsqueda.
  - `RecipeCard`: Muestra una vista previa de la receta.
  - `FilterSelect`: Desplegable para filtrar.
- **Organism (Organismos)**: Secciones complejas que forman parte de la página.
  - `RecipeGrid`: Una cuadrícula que gestiona múltiples `RecipeCard`.
  - `RecipeDetail`: Muestra toda la información, ingredientes e instrucciones de una receta.

### 3. El Marco (`src/layout/`)
Contiene componentes que se mantienen visibles en casi todas las páginas, como el `Navbar` (Navegación) y el `Footer` (Pie de página), gestionados por `MainLayout`.

### 4. Navegación y Páginas (`src/routes/`)
Cada archivo aquí representa una "Pantalla" completa:
- `HomePage`: Presentación y búsqueda inicial.
- `RecipesPage`: Exploración y filtrado.
- `FavoritesPage`: Lista de recetas guardadas por el usuario.
- `NotFoundPage`: Página de error 404 personalizada.

### 5. Lógica de Datos (`src/services/`)
- `api.ts`: Maneja las peticiones Fetch a la API externa.
- `favorites.ts`: Gestiona el guardado y recuperación de favoritas usando `LocalStorage` (persistencia en el navegador).

---

## 🔄 Relación entre Componentes
La aplicación sigue un flujo de datos **unidireccional**:
1. Una **Página** (ej. `RecipesPage`) solicita datos al **Servicio** (`api.ts`).
2. Los datos se guardan en el **Estado** de React (`useState`).
3. Los datos pasan como **Props** a los **Organismos** (`RecipeGrid`).
4. Los organismos distribuyen los datos a las **Moléculas** (`RecipeCard`).
5. Las moléculas usan los **Átomos** (`Button`) para las acciones.

---

## 🛠️ Instalación y Uso
1. Instalar dependencias: `npm install`
2. Ejecutar en desarrollo: `npm run dev`
3. Construir para producción: `npm run build`
