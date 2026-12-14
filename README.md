# Recipia

**Recipia** es una aplicación web de recetas desarrollada con React y TypeScript. Permite consultar un catálogo de recetas, buscar por nombre, filtrar por categoría, visualizar los detalles de cada elaboración y guardar recetas favoritas.

El proyecto está dividido en dos partes:

* **Frontend:** aplicación web desarrollada con React y TypeScript.
* **Backend:** API REST personalizada desarrollada con Node.js, Express y MongoDB.

## Índice

* [Características](#características)
* [Tecnologías utilizadas](#tecnologías-utilizadas)
* [Arquitectura y flujo de datos](#arquitectura-y-flujo-de-datos)
* [Funcionalidades](#funcionalidades)
* [Estructura del proyecto](#estructura-del-proyecto)
* [Rutas de la aplicación](#rutas-de-la-aplicación)
* [Puesta en marcha](#puesta-en-marcha)
* [Repositorios y autoría](#repositorios-y-autoría)

## Características

* Catálogo de recetas con información visual y organizada.
* Búsqueda de recetas por una parte de su nombre (con retardo *debounce* de 500 ms y cancelación de peticiones con `AbortController`).
* Filtrado por categorías y combinación simultánea de búsqueda y filtro.
* Sincronización de los criterios de búsqueda con la URL mediante `useSearchParams`.
* Ordenación alfabética de los resultados.
* Página de detalle con tiempos, dificultad, raciones, ingredientes con unidades y pasos de preparación ordenados.
* Gestión de recetas favoritas mediante contexto global (`FavoriteProvider` y `useFavorites`).
* Persistencia de favoritos entre sesiones mediante `localStorage` con validación y saneamiento de datos.
* Diseño adaptable (*responsive*) a distintos tamaños de pantalla.
* Navegación entre páginas y gestión de errores de ruta mediante React Router (`ErrorPage`).

## Tecnologías utilizadas

### Frontend

| Tecnología | Descripción |
| :--- | :--- |
| **React** | Desarrollo de interfaces mediante componentes funcionales. |
| **TypeScript** | Tipado estático de componentes, propiedades, respuestas y datos. |
| **React Router** | Gestión de rutas, `loader` / `useLoaderData`, navegación y errores de ruta. |
| **CSS Modules** | Estilos encapsulados por componente. |
| **CSS** | Diseño general, variables visuales y adaptación *responsive*. |
| **Fetch API** | Comunicación HTTP con el backend. |
| **localStorage** | Almacenamiento persistente de favoritos en el navegador. |
| **Font Awesome** | Iconografía de la aplicación. |
| **Google Fonts** | Tipografías *Plus Jakarta Sans* y *DM Sans*. |

### Backend

| Tecnología | Descripción |
| :--- | :--- |
| **Node.js** | Entorno de ejecución de JavaScript. |
| **Express** | Framework para desarrollar la API REST. |
| **MongoDB** | Base de datos NoSQL. |
| **Mongoose** | Modelado y gestión de documentos de MongoDB. |

## Arquitectura y flujo de datos

La aplicación utiliza una arquitectura basada en componentes funcionales con responsabilidades diferenciadas que se organizan jerárquicamente para facilitar la reutilización y el mantenimiento.

### Jerarquía de componentes

```text
App
├── FavoriteProvider (Estado global de recetas favoritas)
├── RouterProvider
│   └── Root (Estructura común de la aplicación)
│       ├── Header (Cabecera y navegación principal)
│       └── Outlet (Contenido dinámico según la ruta)
│           ├── Home (Ruta: /)
│           │   ├── FiltersPage (Búsqueda por nombre y filtro por categoría)
│           │   └── RecipesPage (Catálogo dinámico de recetas)
│           │       └── RecipeCard
│           │           ├── RecipeInfo (Descripción, tiempos, dificultad, raciones y categoría)
│           │           └── FavoriteButton
│           ├── Favorites (Ruta: /favorites)
│           │   └── RecipeCard
│           │       ├── RecipeInfo
│           │       └── FavoriteButton
│           └── RecipeDetailPage (Ruta: /recipe/:id)
│               └── RecipeDetailCard
│                   ├── RecipeDetailInfo (Información general, origen y notas)
│                   │   └── FavoriteButton
│                   ├── RecipeIngredients (Listado de ingredientes y unidades)
│                   └── Preparación (Pasos de elaboración ordenados)
└── ScrollToTopButton (Botón flotante para volver al principio de la página)
```

### Responsabilidades principales

| Componente | Responsabilidad |
| :--- | :--- |
| `App` | Configura los proveedores globales (`FavoriteProvider`), el enrutador y el botón de subida. |
| `FavoriteProvider` | Proporciona el estado global de las recetas favoritas y su persistencia. |
| `RouterProvider` | Gestiona las rutas y los `loader` de la aplicación. |
| `Root` | Contiene la estructura común de las páginas (`Header` y `Outlet`). |
| `Header` | Muestra la cabecera y la navegación principal. |
| `Home` | Coordina los filtros de búsqueda y el catálogo de recetas. |
| `FiltersPage` | Gestiona los controles de búsqueda por nombre y filtrado por categoría. |
| `RecipesPage` | Presenta el catálogo inicial y gestiona las consultas filtradas posteriores. |
| `RecipeCard` | Representa individualmente una receta dentro de los listados. |
| `RecipeInfo` | Muestra los metadatos resumidos de la tarjeta (descripción, tiempos, dificultad, raciones y categoría). |
| `Favorites` | Muestra las recetas guardadas como favoritas por el usuario. |
| `RecipeDetailPage` | Presenta la vista de detalle de una receta concreta. |
| `RecipeDetailCard` | Organiza la cabecera, los ingredientes y los pasos de preparación. |
| `RecipeDetailInfo` | Muestra la información general de la receta (tiempos, dificultad, raciones, origen y notas). |
| `RecipeIngredients` | Presenta los ingredientes, cantidades, unidades adaptadas y observaciones. |
| `FavoriteButton` | Permite añadir o quitar una receta de favoritos. |
| `ScrollToTopButton` | Permite desplazarse suavemente al principio de la página. |

### Obtención de datos (`useLoaderData` y `useEffect`)

La aplicación combina la carga inicial mediante `loader` y `useLoaderData` de React Router con actualizaciones reactivas mediante `useEffect` para las búsquedas y filtros:

| Componente | Cómo obtiene los datos |
| :--- | :--- |
| `Home` | Recibe las recetas iniciales mediante `useLoaderData`. |
| `RecipesPage` | Parte de los datos iniciales y utiliza `useEffect` para las búsquedas y filtros posteriores. |
| `RecipeDetailPage` | Recibe la receta concreta mediante `useLoaderData`. |
| `Favorites` | Obtiene y actualiza los datos desde el contexto de favoritos y `localStorage`. |

| Acción del usuario | Qué sucede internamente |
| :--- | :--- |
| **Entrar en Inicio** | El `loader` solicita las recetas iniciales a la API. |
| **Mostrar Inicio** | `useLoaderData` entrega los datos iniciales a `Home`. |
| **Mostrar las tarjetas** | `RecipesPage` renderiza las recetas iniciales ordenadas alfabéticamente. |
| **Escribir en el buscador** | `useEffect` espera 500 ms (*debounce*) y consulta la API cancelando peticiones previas. |
| **Seleccionar una categoría** | `useEffect` consulta la API aplicando el nuevo filtro de categoría. |
| **Limpiar filtros** | `useEffect` vuelve a consultar el catálogo completo sin filtros. |
| **Entrar en el detalle** | El `loader` recupera la receta por su `id`. |
| **Mostrar el detalle** | `useLoaderData` entrega la receta a `RecipeDetailPage`. |
| **Entrar en Favoritos** | Se leen las recetas guardadas mediante el contexto global y `localStorage`. |

## Funcionalidades

* **Catálogo de recetas:** tarjetas con imagen (y recurso alternativo si falla), nombre con desplazamiento horizontal cuando desborda, descripción recortada en una línea, tiempos de preparación y cocción, dificultad, raciones, categoría, acceso al detalle y botón de favoritos.
* **Búsqueda y filtrado:** búsqueda parcial por nombre, filtrado por categoría y combinación de ambos criterios sincronizados con la URL (`useSearchParams`), *debounce* de 500 ms, cancelación con `AbortController` y ordenación alfabética.
* **Detalle de receta:** vista completa con imagen, descripción, categoría, tiempos, dificultad, raciones, origen, notas, listado de ingredientes con unidades y observaciones, y pasos de elaboración ordenados.
* **Favoritos:** selección desde las tarjetas o desde el detalle con guardado automático en `localStorage`.
* **Navegación:** cabecera fija con acceso a *Inicio* y *Favoritos*, botón *Volver* en el detalle y botón flotante para regresar al inicio de la página.

## Estructura del proyecto

```text
src/
├── assets/
│   └── images/                # Imágenes estáticas y recursos de respaldo
├── components/
│   ├── favorites/             # Botón de favoritos (FavoriteButton)
│   ├── header/                # Cabecera y navegación principal (Header)
│   ├── navigation/            # Botón de volver arriba (ScrollToTopButton)
│   └── recipes/               # Tarjetas y bloques de detalle de recetas
├── context/
│   └── favoritesContext.tsx   # Contexto y proveedor global de favoritos
├── hooks/
│   └── useFavorites.ts        # Hook personalizado para consumir favoritos
├── pages/
│   ├── ErrorPage.tsx          # Gestión de errores de ruta
│   ├── Favorites.tsx          # Página de recetas favoritas
│   ├── FiltersPage.tsx        # Formulario de búsqueda y filtros
│   ├── Home.tsx               # Página principal
│   ├── RecipeDetailPage.tsx   # Página de detalle de receta
│   ├── RecipesPage.tsx        # Listado dinámico de recetas
│   └── Root.tsx               # Layout común de la aplicación
├── services/
│   ├── apiService.ts          # Peticiones HTTP e interfaces de datos
│   ├── localStorage.ts        # Hook genérico de persistencia con validación
│   └── logService.ts          # Utilidades de registro en desarrollo
├── styles/
│   ├── styles.css             # Estilos globales y reset
│   └── variables.css          # Paleta de colores, tipografías y bordes
├── App.tsx
├── main.tsx
└── router.tsx
```

## Rutas de la aplicación

| Ruta | Página | Descripción |
| :--- | :--- | :--- |
| `/` | `Home` | Página principal con buscador, filtros y catálogo de recetas. |
| `/favorites` | `Favorites` | Listado de recetas guardadas como favoritas. |
| `/recipe/:id` | `RecipeDetailPage` | Vista detallada de una receta concreta. |

## Puesta en marcha

Para ejecutar Recipia en local es necesario iniciar primero el backend y después el frontend.

### Requisitos previos

* **Node.js** y **npm**.
* **MongoDB** instalado y en ejecución, o acceso a una instancia de MongoDB.

### 1. Backend

Clonar el repositorio del backend y acceder a su carpeta:

```bash
git clone https://github.com/carmen-2026-design/proyect_backend.git
cd proyect_backend
```

Instalar las dependencias, revisar las variables de entorno de conexión a MongoDB e iniciar el servidor:

```bash
npm install
npm run dev
```

La API estará disponible durante el desarrollo en: `http://localhost:3000/api`

### 2. Frontend

Abrir una segunda terminal, clonar el repositorio del frontend y acceder a su carpeta:

```bash
git clone https://github.com/carmen-2026-design/Recipia.git
cd Recipia
```

Instalar las dependencias e iniciar el servidor de desarrollo:

```bash
npm install
npm run dev
```

### 3. Acceder a la aplicación

Una vez iniciados ambos servidores, abrir en el navegador: `http://localhost:5173`

> **Nota:** Los nombres de carpetas, scripts y puertos indicados son los habituales de desarrollo y deben coincidir con la configuración de los respectivos `package.json`.

## Repositorios y autoría

* **Frontend:** [github.com/carmen-2026-design/Recipia](https://github.com/carmen-2026-design/Recipia)
* **Backend:** [github.com/carmen-2026-design/proyect_backend](https://github.com/carmen-2026-design/proyect_backend)
* **Desarrollado por:** Carmen Asensio Espinosa

*Recipia — Un espacio para descubrir, consultar y guardar recetas.*