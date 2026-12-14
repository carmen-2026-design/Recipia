# Recipia

**Recipia** es una aplicación web de recetas desarrollada con React y TypeScript. Permite consultar un catálogo de recetas, buscar por nombre, filtrar por categoría, visualizar los detalles de cada elaboración y guardar recetas favoritas.

El proyecto está dividido en dos partes:

* **Frontend:** aplicación desarrollada con React y TypeScript.

* **Backend:** API personalizada desarrollada con Node.js, Express y MongoDB.


Proyecto desarrollado por Carmen Asensio Espinosa.

## Puesta en marcha

Para ejecutar Recipia en local es necesario iniciar primero el backend y después el frontend.

### Requisitos previos

* Node.js.

* npm.

* MongoDB instalado y en ejecución, o acceso a una instancia de MongoDB.

### 1. Backend

El código fuente de del backend de la API está alojado en GitHub en https://github.com/carmen-2026-design/proyect_backend

Clonar o descargar el repositorio del backend y acceder a su carpeta:

```
cd backend
```

Instalar las dependencias:

```
npm install
```

Comprobar la configuración de conexión a MongoDB y las variables de entorno necesarias.

Iniciar el servidor utilizando el script definido en el `package.json`. Por ejemplo:

```
npm run dev
```

La API estará disponible durante el desarrollo en:

```
http://localhost:3000/api
```

### 2. Frontend

El código fuente del frontend de Recipia está alojado en GitHub en https://github.com/carmen-2026-design/Recipia

Abrir una segunda terminal y acceder a la carpeta del frontend:

```
cd frontend
```

Instalar las dependencias:

```
npm install
```

Iniciar el servidor de desarrollo:

```
npm run dev
```

Si se utiliza la configuración habitual de Vite, la aplicación estará disponible en:

```
http://localhost:5173
```

### 3. Acceder a la aplicación

Una vez iniciados ambos servidores, abrir en el navegador:

```
http://localhost:5173
```

La aplicación consultará el backend para recuperar las recetas y las categorías.

## Características

* Catálogo de recetas con información organizada.

* Búsqueda de recetas por una parte de su nombre.

* Filtrado por categorías.

* Posibilidad de combinar búsqueda y filtros.

* Ordenación alfabética de los resultados.

* Página de detalle con ingredientes y pasos de preparación.

* Gestión de recetas favoritas.

* Persistencia de favoritos mediante `localStorage`.

* Diseño adaptable a diferentes tamaños de pantalla.

* Navegación entre páginas mediante React Router.

## Tecnologías utilizadas

### Frontend

| Tecnología | Descripción | 
| ----- | ----- | 
| **React** | Desarrollo de interfaces mediante componentes. | 
| **TypeScript** | Tipado estático y mayor seguridad en el código. | 
| **React Router** | Gestión de rutas y navegación. | 
| **CSS Modules** | Estilos encapsulados por componente. | 
| **CSS** | Diseño y adaptación responsive. | 
| **Fetch API** | Comunicación con el backend. | 
| **localStorage** | Almacenamiento persistente de favoritos. | 
| **Font Awesome** | Iconografía de la aplicación. | 
| **Google Fonts** | Tipografías *Plus Jakarta Sans* y *DM Sans*. | 

### Backend

| Tecnología | Descripción | 
| ----- | ----- | 
| **Node.js** | Entorno de ejecución de JavaScript. | 
| **Express** | Framework para desarrollar la API. | 
| **MongoDB** | Base de datos NoSQL. | 
| **Mongoose** | Modelado y gestión de documentos de MongoDB. | 

## Arquitectura del proyecto

La aplicación utiliza una arquitectura basada en componentes funcionales. Cada componente tiene una responsabilidad concreta y se organiza jerárquicamente para facilitar la reutilización y el mantenimiento.

### Jerarquía de componentes

```mermaid
flowchart TB

    APP["APP"]

    subgraph GLOBAL["ESTRUCTURA GLOBAL"]
        direction LR
        FP["FavoriteProvider"]
        RP["RouterProvider"]
        ST["ScrollToTopButton"]
    end

    APP --> FP
    APP --> RP
    APP --> ST

    RP --> ROOT["ROOT"]

    ROOT --> HEADER["HEADER"]
    ROOT --> OUTLET["OUTLET"]

    subgraph PAGES["PÁGINAS DE LA APLICACIÓN"]
        direction LR

        subgraph HOME["INICIO"]
            direction TB
            H["Home"]
            FILTERS["FiltersPage"]
            RECIPES["RecipesPage"]
            CARD1["RecipeCard"]
            FB1["FavoriteButton"]

            H --> FILTERS
            H --> RECIPES
            RECIPES --> CARD1
            CARD1 --> FB1
        end

        subgraph FAVORITES["FAVORITOS"]
            direction TB
            F["Favorites"]
            CARD2["RecipeCard"]
            FB2["FavoriteButton"]

            F --> CARD2
            CARD2 --> FB2
        end

        subgraph DETAIL["DETALLE DE RECETA"]
            direction TB
            D["RecipeDetailPage"]
            DC["RecipeDetailCard"]
            INFO["RecipeDetailInfo"]
            ING["RecipeIngredients"]
            STEPS["Preparación"]
            FB3["FavoriteButton"]

            D --> DC
            DC --> INFO
            DC --> ING
            DC --> STEPS
            INFO --> FB3
        end
    end

    OUTLET --> H
    OUTLET --> F
    OUTLET --> D

    classDef app fill:#52643D,color:#fff,stroke:#354529,stroke-width:3px
    classDef global fill:#E8ECDD,color:#34332D,stroke:#687C4E,stroke-width:2px
    classDef page fill:#F7E9DE,color:#34332D,stroke:#C97850,stroke-width:2px
    classDef component fill:#FFFCF5,color:#34332D,stroke:#B9A98F,stroke-width:1.5px
    classDef favorite fill:#EBD3C5,color:#75462F,stroke:#C97850,stroke-width:2px

    class APP app
    class FP,RP,ST,ROOT,HEADER,OUTLET global
    class H,F,D page
    class FILTERS,RECIPES,CARD1,CARD2,DC,INFO,ING,STEPS component
    class FB1,FB2,FB3 favorite
```

### Responsabilidad de los bloques

| Bloque | Función | 
| ----- | ----- | 
| Estructura principal | Gestiona los proveedores, las rutas y los elementos comunes de la aplicación. | 
| Página principal | Permite buscar, filtrar y consultar el catálogo de recetas. | 
| Página de favoritos | Muestra las recetas guardadas por el usuario. | 
| Detalle de receta | Organiza y presenta toda la información de una receta. | 
| Componentes reutilizables | Representan tarjetas, botones e información específica de las recetas. | 

### Responsabilidades principales

| Componente | Responsabilidad | 
| ----- | ----- | 
| `App` | Configura los proveedores y la navegación principal. | 
| `FavoriteProvider` | Proporciona el estado global de las recetas favoritas. | 
| `RouterProvider` | Gestiona las rutas de la aplicación. | 
| `Root` | Contiene la estructura común de las páginas. | 
| `Header` | Muestra la cabecera y la navegación principal. | 
| `Home` | Coordina los filtros y el catálogo de recetas. | 
| `FiltersPage` | Gestiona la búsqueda por nombre y el filtrado por categoría. | 
| `RecipesPage` | Obtiene y muestra el catálogo de recetas. | 
| `RecipeCard` | Representa individualmente una receta. | 
| `Favorites` | Muestra las recetas favoritas. | 
| `RecipeDetailPage` | Obtiene y presenta el detalle de una receta. | 
| `RecipeDetailCard` | Organiza toda la información del detalle. | 
| `RecipeDetailInfo` | Muestra la información general de la receta. | 
| `RecipeIngredients` | Presenta los ingredientes y sus cantidades. | 
| `FavoriteButton` | Permite añadir o quitar una receta de favoritos. | 
| `ScrollToTopButton` | Permite volver al principio de la página. | 

## Funcionalidades

### Catálogo de recetas

La página principal muestra las recetas disponibles mediante tarjetas que incluyen:

* Imagen y nombre.

* Descripción.

* Tiempo de preparación y cocción.

* Dificultad.

* Número de raciones.

* Categoría.

* Acceso al detalle.

* Botón de favoritos.

Cuando la descripción supera el espacio disponible, se recorta y se muestran puntos suspensivos. Los nombres demasiado largos disponen de un desplazamiento horizontal para facilitar su lectura.

Si una imagen no está disponible, se muestra una imagen genérica de sustitución.

### Búsqueda y filtrado

La aplicación permite:

* Buscar recetas introduciendo una parte de su nombre.

* Filtrar por categoría.

* Combinar ambos criterios.

* Mostrar los resultados ordenados alfabéticamente.

La búsqueda incorpora un retardo (*debounce*) de 500 ms para evitar realizar peticiones innecesarias mientras el usuario escribe.

Los criterios de búsqueda se sincronizan con los parámetros de la URL.

Además, se utiliza `AbortController` para cancelar peticiones anteriores cuando se inicia una nueva búsqueda.

### Detalle de las recetas

Cada receta dispone de una página de detalle con:

* Imagen.

* Nombre y descripción.

* Categoría.

* Tiempos de preparación y cocción.

* Dificultad y número de raciones.

* Origen y notas.

* Ingredientes, cantidades y observaciones.

* Pasos de elaboración ordenados.

### Favoritos

Las recetas pueden marcarse como favoritas desde las tarjetas o desde su página de detalle.

La información se guarda en `localStorage`, por lo que los favoritos permanecen disponibles al volver a abrir la aplicación.

### Navegación

La aplicación utiliza React Router para gestionar las diferentes páginas.

Incluye una cabecera común con acceso a Inicio y Favoritos, además de un botón para volver a la página anterior desde el detalle de una receta.

También incorpora un botón flotante para desplazarse al principio de la página.

## Estructura del proyecto

La organización principal del frontend es la siguiente:

```
src/
├── assets/
│   └── images/
│
├── components/
│   ├── favorites/
│   ├── header/
│   ├── navigation/
│   └── recipes/
│
├── context/
│   └── favoritesContext.tsx
│
├── hooks/
│   └── useFavorites.ts
│
├── pages/
│   ├── Favorites.tsx
│   ├── Home.tsx
│   ├── RecipeDetailPage.tsx
│   ├── RecipesPage.tsx
│   ├── FiltersPage.tsx
│   └── Root.tsx
│
├── services/
│   └── apiService.ts
│
├── styles/
│   ├── styles.css
│   └── variables.css
│
├── App.tsx
├── main.tsx
└── router.tsx

```

### Organización por responsabilidades

* `assets`: imágenes y recursos estáticos.

* `components`: componentes reutilizables de la interfaz.

* `context`: gestión del estado compartido.

* `hooks`: Hooks personalizados.

* `pages`: páginas de la aplicación.

* `services`: comunicación con la API.

* `styles`: estilos globales y variables de diseño.

## Rutas de la aplicación

| Ruta | Descripción | 
| ----- | ----- | 
| `/` | Página principal y catálogo de recetas. | 
| `/favorites` | Página de recetas favoritas. | 
| `/recipe/:id` | Detalle de una receta concreta. | 


## NOTAS:
Se combinan el useLoaderData y useEffect para las peticiones a la API:
Componente	Cómo obtiene los datos
Home	Recibe las recetas iniciales mediante useLoaderData.
RecipesPage	Recibe esas recetas y utiliza useEffect para las búsquedas y filtros posteriores.
RecipeDetailPage	Recibe la receta mediante useLoaderData.
Favorites	Mantiene el contexto y localStorage.

El funcionamiento de Recipia quedaría así:
Acción	Qué sucede
Entrar en Inicio	El loader solicita las recetas.
Mostrar Inicio	useLoaderData entrega los datos a Home.
Mostrar las tarjetas	RecipesPage utiliza los datos iniciales.
Escribir en el buscador	useEffect espera 500 ms y consulta la API.
Seleccionar una categoría	useEffect consulta la API con el nuevo filtro.
Limpiar filtros	useEffect vuelve a consultar todas las recetas.
Entrar en el detalle	El loader recupera la receta por su ID.
Mostrar el detalle	useLoaderData entrega la receta al componente.
Entrar en Favoritos	Se utiliza el contexto y localStorage.