# MEMORIA TÉCNICA DEL PROYECTO: Recipia

**Backend API REST para la gestión de recetas**\
*Proyecto realizado por Carmen Asensio*

---

## 1. Descripción y alcance

Recipia es el backend de una aplicación web orientada a consultar y gestionar recetas de cocina. El proyecto surge para resolver la necesidad de centralizar la gestión de recetas de cocina y sus pasos de elaboración, organizando los ingredientes mediante secciones de supermercado estandarizadas y ofreciendo un control de visibilidad granular (pública, `friends`/usuarios autorizados y privada).

El sistema modela cuatro entidades principales en su dominio: `User`, `Category`, `Recipe` y `ShoppingList`. El código analizado implementa los modelos Mongoose de `User`, `Category`, `Recipe` y `ShoppingList` (`shoppingList.model.js`), mientras que los ingredientes, pasos, usuarios autorizados y reseñas se almacenan como subdocumentos embebidos dentro de `Recipe` (`Ingredient`, `Step`, `AuthorizedUser` y `Review`). Por su parte, `ShoppingList` se incluye en el *seed* de la base de datos y se apoya en las mismas secciones de supermercado para gestionar listas de la compra.

La API se ejecuta bajo el prefijo `/api`. Las rutas principales están organizadas por autenticación, recetas, categorías y listas de la compra.

### 1.1. Funcionalidades implementadas

* Registro de usuarios e inicio y cierre de sesión.
* Autenticación mediante JWT, enviado en cabecera `Bearer` o cookie `httpOnly`.
* Consulta de categorías.
* Creación, consulta, modificación y eliminación de recetas mediante permisos de administrador.
* Control de visibilidad de recetas: `public`, `friends` y `private`.
* Filtro de recetas por nombre y por categoría.
* Publicación de reseñas por usuarios autenticados con acceso a la receta.
* Eliminación de reseñas por administradores.
* Creación y gestión de listas de la compra exclusivas de administradores, con cálculo proporcional por comensales, consolidación y conversión de unidades compatibles, agrupación por sección de supermercado, gestión manual de artículos y control de comprados.
* Manejo centralizado de errores y respuestas HTTP.
* Pruebas unitarias con Vitest.

### 1.2. Por qué MongoDB y comparativa frente a SQL

La elección de MongoDB como base de datos orientada a documentos encaja directamente con la naturaleza jerárquica y anidada del dominio de recetas. Una receta no se compone únicamente de metadatos simples, sino que agrupa listas estructuradas de ingredientes, pasos ordenados, usuarios autorizados y reseñas. Al utilizar MongoDB, cada receta se recupera y persiste como un único documento completo, eliminando la necesidad de realizar múltiples consultas o ensamblados complejos en la capa de aplicación durante la lectura habitual de recetas.

En una base de datos relacional (SQL), esta misma estructura requeriría un diseño normalizado compuesto por varias tablas conectadas mediante claves foráneas (`recipes`, `ingredients`, `steps`, `recipe_authorized_users`, `reviews` y `categories`). Para obtener el detalle de una receta, la base de datos tendría que ejecutar operaciones `JOIN` entre todas estas tablas. Además, la evolución del esquema en SQL exigiría migraciones explícitas de tablas y columnas (`ALTER TABLE`), mientras que MongoDB ofrece flexibilidad para evolucionar el formato de los subdocumentos sin bloquear la estructura existente. No obstante, SQL ofrece restricciones relacionales más estrictas mediante claves foráneas nativas, mientras que en MongoDB el mantenimiento de la integridad entre colecciones referenciadas (como `category` o `userId`) se gestiona desde la capa de aplicación a través de Mongoose.

> **Nota del autor:** El desarrollador puede ampliar en esta sección sus motivaciones personales, preferencias de diseño o experiencia previa que influyeron en la decisión de emplear un modelo no relacional para este proyecto.

---

## 2. Tecnologías y herramientas

| Tecnología / herramienta | Uso en el proyecto |
| :--- | :--- |
| **Node.js ($\ge 22.18$)** | Entorno de ejecución de JavaScript. El `Dockerfile` utiliza la imagen `node:24-slim`. |
| **JavaScript con módulos ES** | Organización del código mediante `import` y `export`. `package.json` define `"type": "module"`. |
| **Express 5** | Servidor HTTP, definición de rutas y middlewares. |
| **MongoDB 8** | Base de datos NoSQL. |
| **Mongoose 9** | Esquemas, modelos, validaciones, consultas y referencias. |
| **bcrypt 6** | Hash de contraseñas y comparación durante el login. |
| **jsonwebtoken 9** | Generación y verificación de tokens JWT. |
| **dotenv 18** | Carga de variables de entorno. |
| **cors** | Permite peticiones desde el origen configurado del frontend. |
| **cookie-parser** | Lectura de cookies recibidas en las peticiones. |
| **Vitest 2.1.9** | Ejecución de pruebas unitarias. |
| **JSDoc 4** | Generación de documentación a partir de comentarios JSDoc. |
| **Docker / Docker Compose** | Ejecución coordinada de la API y MongoDB. |
| **Postman** | Colección de peticiones para probar los endpoints. |
| **Swagger** | Dependencias instaladas, pero integración desactivada en el código actual. |

Los comandos disponibles en `package.json` son:

* `npm run dev`
* `npm start`
* `npm test`
* `npm run test:run`
* `npm run test:coverage`
* `npm run docs`

---

## 3. Arquitectura y estructura del proyecto

La aplicación utiliza una arquitectura por capas estructurada de la siguiente manera: las rutas (`routes`) definen y reciben las peticiones HTTP; los middlewares realizan comprobaciones transversales como autenticación, autorización de administrador y captura de errores; los controladores (`controllers`) contienen toda la lógica de negocio de la API; los repositorios (`repositories`) encapsulan el acceso y la persistencia de datos sobre los modelos Mongoose (`models`). Cabe destacar que el proyecto no incluye una capa independiente de servicios (`services`), por lo que la lógica de aplicación reside en los controladores y las consultas a la base de datos se delegan a la capa de repositorios.

### Estructura de directorios del proyecto

```text
recipia-backend/
├── database/
│   └── scripts/
│       └── 01-seed.js
├── docs/
├── postman/
├── src/
│   ├── config/
│   │   ├── constants.js
│   │   ├── db.js
│   │   └── env.js
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── category.controller.js
│   │   ├── recipe.controller.js
│   │   └── shoppingList.controller.js
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   └── error.middleware.js
│   ├── models/
│   │   ├── category.model.js
│   │   ├── recipe.model.js
│   │   ├── shoppingList.model.js
│   │   └── user.model.js
│   ├── repositories/
│   │   ├── category.repository.js
│   │   ├── recipe.repository.js
│   │   ├── shoppingList.repository.js
│   │   └── user.repository.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── category.routes.js
│   │   ├── recipe.routes.js
│   │   ├── router.js
│   │   └── shoppingList.routes.js
│   ├── utils/
│   │   ├── HttpError.js
│   │   └── permissions.js
│   └── index.js
└── test/
    ├── controllers/
    │   └── recipe.controller.test.js
    └── middlewares/
        ├── errorHandler.test.js
        ├── isAdmin.test.js
        ├── isAuthenticated.test.js
        ├── isAuthenticatedOptional.test.js
        └── notFound.test.js
```

| Ruta / carpeta | Responsabilidad |
| :--- | :--- |
| `src/index.js` | Crea la aplicación Express, configura middlewares, monta el router, registra el tratamiento de errores, conecta con MongoDB e inicia el servidor. |
| `src/config/` | Constantes, lectura de variables de entorno y conexión a MongoDB. |
| `src/models/` | Esquemas y modelos Mongoose de `User`, `Category`, `Recipe` y `ShoppingList`. |
| `src/routes/` | Definición de endpoints y middlewares asociados (incluyendo listas de la compra en `shoppingList.routes.js`). |
| `src/controllers/` | Lógica de autenticación, recetas, categorías y listas de la compra. |
| `src/repositories/` | Consultas y operaciones sobre los modelos Mongoose (incluyendo `shoppingList.repository.js`). |
| `src/middlewares/` | Autenticación, autorización de administrador, ruta no encontrada y gestión centralizada de errores. |
| `src/utils/` | `HttpError` y funciones auxiliares de permisos. |
| `test/` | Pruebas unitarias de middlewares y de controladores. |
| `database/scripts/` | Script de inicialización de usuarios, categorías, recetas y documentos de listas de compra. |
| `postman/` | Colección de Postman con peticiones agrupadas por funcionalidad. |
| `docs/` | Contiene una memoria anterior del proyecto; debe mantenerse alineada con el código actual. |

### 3.1. Archivos principales

| Archivo | Función |
| :--- | :--- |
| `src/controllers/auth.controller.js` | Registro, login, logout y consulta del usuario autenticado. |
| `src/controllers/recipe.controller.js` | Consulta filtrada, detalle, alta, modificación, eliminación y reseñas. |
| `src/controllers/category.controller.js` | Consulta de categorías. |
| `src/controllers/shoppingList.controller.js` | Creación de listas desde recetas, consulta, modificación, gestión manual de artículos, marcado de comprados y eliminación de listas de la compra. |
| `src/repositories/user.repository.js` | Alta y búsqueda de usuarios. |
| `src/repositories/category.repository.js` | Consulta ordenada de categorías. |
| `src/repositories/recipe.repository.js` | CRUD de recetas y operaciones sobre reseñas. |
| `src/repositories/shoppingList.repository.js` | Consultas y operaciones de persistencia sobre el modelo `ShoppingList` y acceso a recetas para cálculo de ingredientes. |
| `src/middlewares/auth.middleware.js` | Obtención y validación de JWT y comprobación del rol `admin`. |
| `src/middlewares/error.middleware.js` | 404 de rutas y conversión de errores a respuestas HTTP. |
| `src/config/env.js` | Carga y comprobación de variables de entorno obligatorias. |
| `src/config/db.js` | Construcción de URI y conexión a MongoDB. |
| `src/config/constants.js` | Roles permitidos y secciones de supermercado. |
| `src/utils/HttpError.js` | Error de aplicación con código HTTP. |
| `src/utils/permissions.js` | Funciones genéricas `isOwner` e `isOwnerOrAdmin`; no se utilizan en los controladores actuales de recetas. |

### 3.2. Secuencia general de una petición

1. El cliente envía una petición HTTP a una ruta bajo `/api`.
2. Express aplica los middlewares globales: `CORS`, `express.json` y `cookie-parser`.
3. El router selecciona el grupo de rutas correspondiente.
4. Si procede, `isAuthenticated` o `isAuthenticatedOptional` valida el JWT y rellena `req.user`.
5. `isAdmin` comprueba el rol cuando la operación está reservada a administradores.
6. El controlador valida los datos y aplica las reglas de negocio.
7. El controlador utiliza el repositorio para consultar o modificar MongoDB mediante Mongoose.
8. La respuesta se devuelve con el código HTTP correspondiente; los errores pasan por `notFound` o `errorHandler`.

---

## 4. Configuración y puesta en marcha

### 4.1. Variables de entorno

La configuración se centraliza en `src/config/env.js`. El módulo carga `dotenv` y comprueba la presencia de `JWT_SECRET`, `MONGO_HOST`, `MONGO_PORT`, `MONGO_USER`, `MONGO_PASSWORD` y `MONGO_DB`. Si falta alguna variable obligatoria, la aplicación lanza un error durante el arranque.

| Variable | Finalidad |
| :--- | :--- |
| `NODE_ENV` | Entorno de ejecución; por defecto `development`. |
| `APP_PORT` | Puerto publicado en el equipo anfitrión; por defecto `3000`. |
| `FRONTEND_URL` | Origen permitido por CORS; por defecto `http://localhost:5173`. |
| `JWT_SECRET` | Clave para firmar y verificar JWT. |
| `MONGO_HOST` / `MONGO_PORT` | Nombre o dirección del servidor MongoDB y puerto publicado. |
| `MONGO_USER` / `MONGO_PASSWORD` | Credenciales de conexión. |
| `MONGO_DB` | Nombre de la base de datos. |
| `MONGO_AUTH_SOURCE` | Base de autenticación; por defecto `admin`. |

El repositorio incluye `.env.example` como plantilla. El archivo `.env` real no se reproduce en esta memoria y sus valores deben mantenerse privados.

### 4.2. Docker Compose

`docker-compose.yml` define dos servicios:

* **`app`**: construye la imagen desde `Dockerfile`, carga `.env`, publica `APP_PORT` hacia el puerto `3000` del contenedor y monta el proyecto como volumen.
* **`mongo`**: utiliza `mongo:8`, inicializa credenciales y base de datos, publica `MONGO_PORT` y conserva los datos en el volumen `mongo_data`.

La API depende de que MongoDB supere su *healthcheck*. El script `database/scripts` se monta en `/docker-entrypoint-initdb.d`, por lo que MongoDB lo ejecuta al inicializar un volumen de datos vacío.

### 4.3. Arranque local

1. Crear el archivo `.env` a partir de `.env.example` y completar los valores necesarios.
2. Instalar dependencias con `npm install`.
3. Arrancar los servicios con `docker compose up --build`.
4. Comprobar el endpoint `GET /api/health`.

El servidor escucha en el puerto `3000` dentro del contenedor. El puerto externo se configura mediante `APP_PORT`.

---

## 5. Modelo de datos

Los modelos Mongoose definidos en `src/models` son `User`, `Category`, `Recipe` y `ShoppingList`. `Recipe` utiliza referencias a `Category` y subdocumentos embebidos para los elementos que pertenecen a una receta, mientras que `ShoppingList` persiste las listas de la compra y sus artículos consolidados en la colección `shoppingLists`.

### 5.1. User

| Campo | Tipo / reglas | Descripción |
| :--- | :--- | :--- |
| `username` | `String`, obligatorio, único, 3-20 caracteres, `trim` | Nombre de usuario. |
| `email` | `String`, obligatorio, único, minúsculas y formato email | Correo electrónico. |
| `password` | `String`, obligatorio, `select: false` | Hash bcrypt; no se devuelve en consultas normales ni en JSON. |
| `role` | `String`, enum `user`/`admin`; default `user` | Rol del usuario. |
| `createdAt` / `updatedAt` | `Date`, `timestamps` | Fechas automáticas. |

El *transform* de `toJSON` elimina `password` y `__v` de la salida JSON.

### 5.2. Category

| Campo | Tipo / reglas | Descripción |
| :--- | :--- | :--- |
| `name` | `String`, obligatorio, único, `trim` | Nombre de la categoría. |
| `slug` | `String`, obligatorio, único, `lowercase`, `trim`, `immutable` | Identificador estable utilizado en la API. También referencia o valor de ilustración. |
| `description` | `String`, opcional, default vacío | Descripción. |
| `isActive` | `Boolean`, default `true` | Indica si la categoría está activa. |
| `createdAt` / `updatedAt` | `Date`, `timestamps` | Fechas automáticas. |

Las categorías se consultan ordenadas alfabéticamente. En las operaciones de creación y modificación de recetas, el controlador recibe el `slug`, busca una categoría activa y sustituye el valor por su `ObjectId` antes de persistir la receta.

### 5.3. Recipe

| Campo | Tipo / reglas | Defecto | Descripción |
| :--- | :--- | :--- | :--- |
| `name` | `String` | Requerido, `trim` | Nombre de la receta. |
| `description` | `String` | Opcional, `trim`. `""` | Descripción de la receta. |
| `origin` | `String` | Opcional, `trim`. `""` | Origen de la receta. |
| `url` | `String` | Opcional, `trim`, validación URL http/https si no está vacío. `""` | URL de referencia de la receta. |
| `category` | `Schema.Types.ObjectId` | Requerido, `ref: "Category"` | Categoría a la que pertenece la receta. |
| `difficulty` | `String` | Requerido, `enum: ["easy", "medium", "hard"]` | Nivel de dificultad de elaboración. |
| `preparationTime` | `Number` | Requerido, `min: 0` | Tiempo de preparación en minutos. |
| `cookingTime` | `Number` | Requerido, `min: 0` | Tiempo de cocción en minutos. |
| `servings` | `Number` | Requerido, `min: 1`. `4` | Número de comensales. |
| `notes` | `String` | Opcional, `trim`. `""` | Notas adicionales de elaboración. |
| `visibility` | `String` | Requerido, `enum: ["public", "friends", "private"]`. `"private"` | Nivel de visibilidad de la receta. |
| `authorizedUsers[]` | Array de subdocumentos | `[authorizedUserSchema]`, `[]` | Usuarios autorizados para consultar recetas con visibilidad `friends`. |
| `ingredients[]` | Array de subdocumentos | `[ingredientSchema]`, requerido, `min length: 1` | Lista de ingredientes necesarios para la receta. |
| `steps[]` | Array de subdocumentos | `[stepSchema]`, requerido, `min length: 1` | Pasos ordenados de elaboración de la receta. |
| `reviews[]` | Array de subdocumentos | `[reviewSchema]`, `[]` | Reseñas publicadas sobre la receta. |
| `createdAt` | `Date` | Opción `timestamps: true` (automático) | Fecha y hora de creación automática del documento. |
| `updatedAt` | `Date` | Opción `timestamps: true` (automático) | Fecha y hora de última actualización automática del documento. |

### 5.4. Subdocumentos de Recipe

| Subdocumento | Campos y validaciones |
| :--- | :--- |
| `authorizedUsers[]` | `userId`: `ObjectId` ref `User` obligatorio; `username`: obligatorio y `trim`. Opciones de esquema: `_id: false`. |
| `ingredients[]` | `name`: obligatorio, `trim`; `quantity`: obligatoria y mayor que cero (`min: Number.MIN_VALUE`); `unit`: obligatoria; enum `g`, `kg`, `ml`, `l`, `unit`, `tbsp`, `tsp` o `pinch`; `section`: enum `INGREDIENT_SECTIONS` y default `other`; `observations`: `trim` y default `""`; `optional`: `Boolean` obligatorio y default `false`. Opción de esquema: `_id: false`. |
| `steps[]` | `order`: obligatorio y mínimo `1`; `description`: obligatoria y `trim`. Opción de esquema: `_id: false`. |
| `reviews[]` | `userId`: `ObjectId` ref `User` obligatorio; `username`: obligatorio y `trim`; `text`: obligatorio y `trim`; `createdAt`: `Date` con default `Date.now`. Opción de esquema: `_id` propio de Mongoose. |

Los subdocumentos de ingredientes, pasos y usuarios autorizados no generan identificadores propios en el esquema (`_id: false`). Las reseñas sí utilizan subdocumentos Mongoose con identificador propio, lo que permite eliminarlas individualmente mediante su `reviewId`.

### 5.5. ShoppingList y subdocumentos de artículos

Las listas de la compra residen en la colección `shoppingLists` y almacenan los ingredientes consolidados como subdocumentos embebidos en `items[]`. Se conservan los identificadores de las recetas de origen (sin copiar el documento íntegro de la receta ni un historial de cambios), de modo que una lista ya generada permanece independiente ante modificaciones posteriores de las recetas.

| Campo / Subdocumento | Tipo / reglas | Descripción |
| :--- | :--- | :--- |
| `userId` / `createdBy` | `ObjectId` (`ref: User`) / creador | Identificador del administrador que crea la lista (y datos de creador según el esquema). |
| `name` | `String`, obligatorio, `trim` | Nombre de la lista de la compra. |
| `recipes[]` | Array de `ObjectId` (`ref: Recipe`) | Identificadores de las recetas seleccionadas como origen de la lista. |
| `items[].name` | `String`, obligatorio, `trim` | Nombre del ingrediente o artículo de la lista. |
| `items[].quantity` | `Number`, opcional, admite decimales | Cantidad del artículo. Puede omitirse o quedar vacía cuando se añade manualmente un ingrediente sin cantidad; no se aplica redondeo automático. |
| `items[].unit` | `String`, opcional | Unidad de medida (dentro del conjunto cerrado de unidades cuando aplique; puede ir vacía en añadidos manuales). |
| `items[].section` | `String`, enum `INGREDIENT_SECTIONS`, default `"other"` | Sección del supermercado compartida con los ingredientes de recetas. |
| `items[].observations` | `String`, opcional, `trim` | Observaciones adicionales del artículo. |
| `items[].purchased` | `Boolean`, obligatorio, default `false` | Indica si el artículo ya ha sido comprado. |
| `createdAt` / `updatedAt` | `Date`, `timestamps` | Fechas automáticas de creación y última modificación. |

### 5.6. Relaciones y colecciones

* **`User`**: colección de usuarios.
* **`Category`**: colección de categorías.
* **`Recipe`**: colección de recetas; `category` referencia `Category`.
* **`ShoppingList`**: colección de listas de la compra (`shoppingLists`), con referencia al usuario administrador creador y a las recetas seleccionadas (`recipes[]`), y artículos embebidos (`items[]`).
* Los usuarios autorizados y las reseñas contienen referencias a `User`.

**Datos embebidos (subdocumentos):** Los ingredientes (`ingredients[]`) y los pasos de preparación (`steps[]`) se almacenan embebidos en `Recipe` porque carecen de sentido de forma independiente fuera de su receta y siempre se leen junto a ella, evitando `JOIN`s/`populate`s innecesarios. Los usuarios autorizados (`authorizedUsers[]`) también se embeben para evaluar rápidamente los permisos de acceso durante la consulta. Las reseñas (`reviews[]`) se embeben como subdocumentos Mongoose con un `_id` propio asignado automáticamente, lo que permite recuperarlas al consultar la receta pero conservando la capacidad de eliminar una reseña de forma individual mediante su `reviewId`. De forma análoga, los artículos de una lista de la compra (`ShoppingList.items[]`) se embeben dentro de su lista.

**Datos referenciados:** Las categorías (`category`) se mantienen en su propia colección `Category` y se referencian por `ObjectId` desde `Recipe`, permitiendo que las categorías existan de forma independiente y se reutilicen entre múltiples recetas. Del mismo modo, los usuarios de la aplicación residen en la colección `User` y se referencian por su identificador (`userId` / `ref: User`) dentro de las reseñas, usuarios autorizados y listas de la compra, y las recetas seleccionadas se referencian desde las listas de la compra.

El diseño del modelo de datos combina el embebido de subdocumentos con la referencia entre colecciones para equilibrar el rendimiento de lectura y la integridad de los datos. Las secciones del supermercado se comparten entre los ingredientes de las recetas (`Recipe.ingredients[].section`) y los artículos de las listas de la compra (`ShoppingList.items[].section`). Se utilizan códigos comunes para mantener una clasificación coherente y evitar denominaciones diferentes para una misma sección.

| Código | Nombre visible | Ejemplos |
| :--- | :--- | :--- |
| `fruit_vegetables` | Frutas y verduras | Tomates, cebollas, lechugas, manzanas |
| `meat` | Carnicería | Pollo, ternera, cerdo |
| `fish_seafood` | Pescadería | Merluza, gambas, bacalao |
| `dairy_eggs` | Lácteos y huevos | Leche, queso, yogures, huevos |
| `bakery` | Panadería | Pan, pan rallado, masas |
| `pasta_rice_legumes` | Pasta, arroz y legumbres | Espaguetis, arroz, lentejas |
| `canned_preserves` | Conservas y envasados | Atún en conserva, tomate en lata, aceitunas |
| `oils_sauces` | Aceites, salsas y vinagres | Aceite de oliva, mayonesa, vinagre |
| `spices_condiments` | Especias y condimentos | Sal, pimienta, pimentón, orégano |
| `frozen` | Congelados | Verduras congeladas, pescado congelado |
| `beverages` | Bebidas | Agua, zumos, refrescos |
| `snacks_sweets` | Aperitivos y dulces | Frutos secos, chocolate, galletas |
| `other` | Otros | Ingredientes que no encajen en las categorías anteriores |

### 5.7. Generación, escalado, consolidación y conversión en listas de la compra

Al crear una lista de la compra a partir de varias recetas seleccionadas, se aplica la siguiente lógica sobre los ingredientes de las recetas:

* **Adaptación por comensales:** cada receta parte de su número original de comensales (`servings`), pudiendo indicarse un número distinto por receta. Las cantidades se escalan proporcionalmente ($\text{cantidad original} \times (\text{comensales deseados} / \text{comensales originales})$), admitiendo decimales sin redondeo automático.
* **Identidad de ingredientes:** los ingredientes se consideran distintos cuando sus nombres difieren (por ejemplo, *Tomate*, *Tomate natural*, *Tomate triturado* y *Tomate cherry* no se agrupan automáticamente entre sí).
* **Consolidación y conversión de unidades compatibles:** se agrupan ingredientes con mismo nombre y unidades compatibles mediante conversión exclusiva entre `kg` y `g` ($1\text{ kg} = 1.000\text{ g}$) y entre `l` y `ml` ($1\text{ l} = 1.000\text{ ml}$). No se realizan conversiones entre cucharadas (`tbsp`), cucharaditas (`tsp`), pizcas (`pinch`), unidades (`unit`) ni entre medidas de peso y volumen. Al consolidar se expresa en una unidad cómoda sin redondeos automáticos.
* **Agrupación por sección:** los artículos resultantes utilizan los códigos de `INGREDIENT_SECTIONS` (por defecto `other`) para agruparse u ordenarse por sección del supermercado, con `purchased` inicializado a `false`.

---

## 6. Usuarios, autenticación y permisos

### 6.1. Roles

| Rol | Capacidades implementadas |
| :--- | :--- |
| **Sin logear** | Consultar recetas públicas; consultar categorías. |
| **`user`** | Consultar recetas públicas y `friends` autorizadas; publicar reseñas en recetas accesibles; consultar categorías; autenticarse y consultar su perfil. No puede crear ni gestionar listas de la compra (recibe `403`). |
| **`admin`** | Consultar todas las recetas; crear, modificar y eliminar recetas; publicar reseñas y eliminar reseñas; consultar categorías; crear, consultar, modificar y eliminar listas de la compra, gestionar sus ingredientes (añadir, modificar, eliminar) y marcar ingredientes como comprados. |

El registro público fuerza `role: "user"` e ignora cualquier valor `role` recibido en el body.

### 6.2. Registro

`POST /api/auth/register` recibe `username`, `email`, `password` y `passwordRepeat`.

Comprueba que la contraseña tenga al menos ocho caracteres, una mayúscula, una minúscula, un número y un carácter especial del conjunto `! @ # $ % & *`. También comprueba que `password` y `passwordRepeat` coincidan. La contraseña se cifra con `bcrypt` (coste `10`) antes de guardar el usuario.

### 6.3. Login y JWT

`POST /api/auth/login` recibe `email` y `password`, busca el usuario incluyendo el campo `password` y compara la contraseña con `bcrypt.compare`.

Si las credenciales son correctas, firma un JWT con `_id`, `role` y `username`, con una duración de 24 horas. El token se entrega en el cuerpo JSON y también en una cookie llamada `token`. La cookie utiliza `httpOnly`, `sameSite: "strict"` y `secure` cuando `NODE_ENV` es `production`.

La autenticación acepta `Authorization: Bearer` o la cookie; si llegan ambas, tiene prioridad la cabecera.

### 6.4. Middlewares

| Middleware | Comportamiento |
| :--- | :--- |
| `isAuthenticated` | Exige token válido. Si falta o no es válido, devuelve error `401`. Guarda `_id`, `role` y `username` en `req.user`. |
| `isAuthenticatedOptional` | Permite continuar sin token como usuario anónimo; si se proporciona token, debe ser válido. Un token inválido produce `401`. |
| `isAdmin` | Exige `req.user` y rol `admin`. Sin usuario devuelve `401`; con rol distinto de `admin` devuelve `403`. |

### 6.5. Logout y perfil

`POST /api/auth/logout` elimina la cookie `token` mediante `clearCookie` y devuelve un mensaje de sesión cerrada. `GET /api/auth/me` exige autenticación y recupera el usuario desde la base de datos.

El logout elimina la cookie del navegador; cuando el cliente utiliza el token en cabecera, debe dejar de conservarlo por su cuenta.

---

## 7. Reglas de visibilidad de recetas

| Visibilidad | Quién puede consultar |
| :--- | :--- |
| `public` | Cualquier persona, incluso sin iniciar sesión. |
| `friends` | Usuarios autenticados incluidos en `authorizedUsers` y administradores. |
| `private` | Solo administradores. |

El término `friends` no representa un sistema de amistades. Es una lista explícita de usuarios autorizados almacenada en `authorizedUsers`, con `userId` y `username`.

En el listado, el controlador construye filtros MongoDB según el usuario:

* `admin` recibe todas las recetas;
* usuario autenticado recibe `public` y `friends` donde su `_id` figure en `authorizedUsers.userId`;
* usuario anónimo recibe solo `public`.

En el detalle se aplica la función `canAccessRecipe`. Cuando una receta no existe o el usuario no tiene acceso, el controlador responde `404`.

### 7.1. Matriz de acceso de los datos iniciales del seed

| Receta | Categoría | Pública: Todos | Aurora | Sofía | Ander | Privada: Administradores (Karla) |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| Albóndigas en salsa | Carnes |  | X | X |  |  |
| Ensalada de pasta / Espaguetis a la carbonara | Ensaladas / Pasta | X |  |  | X |  |
| Merluza en salsa verde | Pescados |  |  |  |  | X |
| Tarta de manzana | Postres |  | X |  |  |  |
| Tortilla de patatas | Entrantes | X |  |  |  |  |

Esta tabla refleja literalmente el *seed* incluido. Un usuario sin loggear puede ver las recetas públicas. Un usuario loggeado con rol `user` puede ver las recetas públicas y las recetas en las que está autorizado; por ejemplo, Aurora puede ver la ensalada de pasta, la tortilla de patatas, las albóndigas en salsa y la tarta de manzana. Un usuario loggeado con rol `admin` puede ver todas las recetas.

---

## 8. API REST y endpoints

Todas las rutas se montan bajo `/api`. El router principal incluye `/health`, `/auth`, `/recipe`, `/category` y las rutas de listas de la compra (`shoppingList.routes.js`).

### 8.1. Estado de la API

| Método | Ruta | Acceso | Descripción |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Público | Comprueba que la API está en funcionamiento. |

### 8.2. Autenticación

| Método | Ruta | Acceso | Descripción |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Público | Registra usuario con rol `user`. |
| `POST` | `/api/auth/login` | Público | Inicia sesión y entrega JWT y cookie. |
| `POST` | `/api/auth/logout` | Público | Elimina la cookie de sesión. |
| `GET` | `/api/auth/me` | Autenticado | Devuelve el usuario de la sesión. |

### 8.3. Recetas y reseñas

| Método | Ruta | Acceso | Descripción |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/recipe` | Opcional | Lista recetas accesibles; admite filtros `name` y `category`. |
| `GET` | `/api/recipe/:id` | Opcional | Obtiene el detalle si la visibilidad permite el acceso. |
| `POST` | `/api/recipe` | Admin | Crea una receta. |
| `PATCH` | `/api/recipe/:id` | Admin | Modifica los campos editables de una receta. |
| `DELETE` | `/api/recipe/:id` | Admin | Elimina una receta. |
| `POST` | `/api/recipe/:id/review` | Autenticado | Añade una reseña si el usuario puede acceder a la receta. |
| `DELETE` | `/api/recipe/:id/review/:reviewId` | Admin | Elimina una reseña. |

Los campos editables de receta se filtran mediante una lista blanca en `getEditableData`. Incluye `name`, `description`, `origin`, `url`, `category`, `difficulty`, `preparationTime`, `cookingTime`, `servings`, `notes`, `visibility`, `authorizedUsers`, `ingredients` y `steps`.

En `PATCH`, si se envía `ingredients` o `steps`, el valor recibido sustituye el array completo; no se realiza una actualización parcial de elementos internos.

Los endpoints de la API devuelven códigos de estado HTTP estandarizados (`200 OK` para lecturas y actualizaciones, `201 Created` para creaciones, `400 Bad Request` para datos inválidos, `401 Unauthorized` para autenticación requerida o token expirado, `403 Forbidden` para restricciones de administrador, `404 Not Found` para recursos inexistentes o no accesibles, `409 Conflict` para duplicados y `500 Internal Server Error` para fallos no previstos). Las respuestas de éxito devuelven objetos JSON formateados con el recurso o listado solicitado. *(Nota: los esquemas JSON exactos y ejemplos detallados de payload de cada endpoint quedan pendientes de confirmación definitiva conforme se finalicen las integraciones de cliente).*

#### Parámetros de consulta de las recetas

| Parámetro | Ejemplo | Comportamiento |
| :--- | :--- | :--- |
| `name` | `?name=salsa` | Búsqueda parcial por nombre, sin distinguir mayúsculas y minúsculas. |
| `category` | `?category=carnes` | Filtra por slug de categoría; se resuelve a su `ObjectId`. |
| `Combinación` | `?name=salsa&category=carnes` | Aplica simultáneamente ambos filtros y las reglas de visibilidad. |

El repositorio ordena las recetas por `name` ascendente y utiliza `populate('category')` para devolver los datos de la categoría.

### 8.4. Categorías

| Método | Ruta | Acceso | Descripción |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/category` | Público | Lista categorías ordenadas por nombre. |

### 8.5. Listas de la compra

Las operaciones sobre listas de la compra se exponen bajo `/api` (definidas en `src/routes/shoppingList.routes.js` y atendidas por `src/controllers/shoppingList.controller.js`) y requieren autenticación JWT y rol `admin` (devolviendo `401` sin autenticación válida y `403` para usuarios con rol `user`):

| Operación | Acceso | Descripción |
| :--- | :--- | :--- |
| **Crear lista desde recetas** | Admin | Genera y guarda una lista consolidada a partir de las recetas seleccionadas y sus comensales (por defecto los de cada receta o los indicados). |
| **Consultar listas y detalle** | Admin | Lista las listas de la compra guardadas y consulta una lista concreta por identificador. |
| **Modificar lista** | Admin | Actualiza los datos editables de la lista (como su nombre). |
| **Gestión de artículos (`items[]`)** | Admin | Añade ingredientes manualmente (con cantidad y unidad opcionales), modifica ingredientes existentes, marca artículos como comprados (`purchased`) o elimina artículos. |
| **Eliminar lista** | Admin | Elimina una lista de la compra existente. |

#### Parámetros de consulta de las listas de la compra

| Parámetro | Ejemplo | Comportamiento |
| :--- | :--- | :--- |
| `name` | `?purchaseList=false` | Búsqueda de las listas pendientes de comprar. |

---

## 9. Validaciones y gestión de errores

Las validaciones de los datos persistidos se definen principalmente en los esquemas Mongoose. Los controladores también validan identificadores, campos de entrada y reglas de acceso.

| Código HTTP | Uso en el proyecto |
| :--- | :--- |
| `200` | Consultas, modificaciones, eliminaciones y operaciones correctas que no crean un recurso. |
| `201` | Registro, creación de receta, creación de lista de la compra y publicación de reseña. |
| `400` | Datos incorrectos, `ObjectId` inválido, categoría inexistente o body JSON mal formado. |
| `401` | Falta de autenticación o JWT inválido/caducado. |
| `403` | Usuario autenticado sin permisos de administrador (incluyendo intentos de acceso o gestión de listas de la compra por usuarios `user`). |
| `404` | Ruta, receta, lista de la compra, reseña o usuario no encontrado; también se oculta la existencia de recetas sin acceso. |
| `409` | Duplicidad de campos únicos, como `email` o `username`. |
| `500` | Error interno no previsto. |

`HttpError` encapsula `status` y `message`. `notFound` genera un `HttpError` `404` cuando ninguna ruta responde. `errorHandler` convierte `HttpError`, errores de validación Mongoose, `CastError`, duplicados MongoDB (código `11000`) y JSON inválido en respuestas controladas. Los errores no reconocidos se registran en consola y devuelven un mensaje genérico `500`.

Las respuestas de validación Mongoose incluyen un objeto `details` con los mensajes por campo.

---

## 10. Pruebas automatizadas

El proyecto utiliza Vitest 2.1.9. La configuración `vitest.config.js` define variables de entorno específicas para que los módulos de configuración puedan cargarse durante los tests.

| Archivo | Número de pruebas | Ámbito |
| :--- | :---: | :--- |
| `test/middlewares/isAuthenticated.test.js` | 6 | Autenticación obligatoria. |
| `test/middlewares/isAdmin.test.js` | 3 | Autorización de administrador. |
| `test/middlewares/isAuthenticatedOptional.test.js` | 4 | Autenticación opcional. |
| `test/middlewares/notFound.test.js` | 2 | Tratamiento de rutas inexistentes. |
| `test/middlewares/errorHandler.test.js` | 7 | Conversión centralizada de errores. |
| `test/controllers/recipe.controller.test.js` | 36 | Listado, detalle, creación, modificación, eliminación y reseñas. |
| **TOTAL** | **58** | **Pruebas identificadas en los archivos incluidos.** |

Los archivos de pruebas muestran el uso de *mocks* para aislar los controladores y middlewares. No se incluye una prueba de integración que levante una instancia real de MongoDB. El número de pruebas se ha obtenido contando los casos declarados en los seis archivos de test incluidos.

**Comandos:** `npm test` ejecuta Vitest en modo interactivo; `npm run test:run` ejecuta una pasada; `npm run test:coverage` solicita cobertura.

**Priorización de las pruebas:** Se ha dado prioridad a la cobertura de pruebas unitarias sobre los middlewares de autenticación/autorización y sobre el controlador de recetas. Esta decisión responde a la necesidad de garantizar la seguridad de las fronteras de acceso (verificación de JWT, rol `admin` y reglas de visibilidad `public` / `friends` / `private`) y proteger las operaciones centrales de la aplicación (búsqueda filtrada, alta, modificación de recetas y gestión de reseñas) mediante *mocks* que aíslan la lógica de negocio frente a la base de datos.

---

## 11. Datos iniciales (seed)

`database/scripts/01-seed.js` inserta datos de ejemplo directamente en MongoDB mediante `mongosh`. El script se ejecuta automáticamente desde Docker cuando MongoDB inicializa un volumen vacío.

| Colección | Datos insertados por el seed |
| :--- | :--- |
| `users` | 5 usuarios: Karla y Koldo (`admin`); Aurora, Sofía y Ander (`user`). |
| `categories` | 6 categorías: Entrantes, Ensaladas, Carnes, Pescados, Pasta y Postres. |
| `recipes` | 6 recetas: Tortilla de patatas, Ensalada de pasta, Albóndigas en salsa, Merluza en salsa verde, Espaguetis a la carbonara y Tarta de manzana. |
| `shoppingLists` | 2 documentos de ejemplo: una lista marcada como realizada y otra pendiente. |

El *seed* indica que la contraseña de todos los usuarios de prueba es `Secreta-1` y guarda directamente el hash bcrypt. Las secciones de ingredientes usan los códigos definidos en `INGREDIENT_SECTIONS`.

El script crea índices para `email` de usuario, `name` y `slug` de categoría, `category`, `visibility` y `name` de receta, y `createdBy.id` en `shoppingLists`.

---

## 12. Retos y soluciones

Durante el desarrollo del proyecto se abordaron diversos desafíos técnicos clave:

* **Filtro de visibilidad y ocultación de existencia (`404` vs `403`):** Para preservar la privacidad de recetas privadas o restringidas a amigos, el controlador intercepta las consultas no autorizadas y devuelve un código `404 Not Found` en lugar de `403 Forbidden`, evitando revelar la existencia de recetas a usuarios sin permiso.
* **Sustitución completa de arrays en actualizaciones `PATCH`:** En las modificaciones parciales de recetas, la actualización de subdocumentos embebidos (ingredientes o pasos) sustituye el array completo enviado en la petición en lugar de realizar modificaciones parciales elemento a elemento, garantizando la consistencia del orden y la estructura.
* **Consolidación de ingredientes, escalado por comensales y conversión de unidades en listas de la compra:** Al generar una lista conjunta a partir de varias recetas, se escalan las cantidades según los comensales solicitados y se consolidan ingredientes con el mismo nombre y unidades compatibles ($\text{kg}/\text{g}$ y $\text{l}/\text{ml}$), evitando conversiones arbitrarias entre unidades de cocina o entre peso y volumen, sin aplicar redondeos automáticos y permitiendo artículos manuales sin cantidad o unidad.
* **Precedencia de autenticación (Header vs Cookie):** El middleware de autenticación se diseñó para dar prioridad a la cabecera `Authorization: Bearer` sobre la cookie HTTP-only `token`, permitiendo el uso flexible tanto desde clientes web con cookies como desde herramientas externas de API o aplicaciones móviles.
* **Normalización centralizada de errores:** Se unificó el tratamiento de excepciones en `errorHandler` para convertir automáticamente fallos de validación de Mongoose, errores de conversión de `ObjectId` (`CastError`) y duplicados de clave única de MongoDB (código `11000`) en respuestas HTTP claras con formato uniforme y código adecuado.

> **Nota del autor:** Espacio reservado para que el desarrollador añada retos personales específicos experimentados durante la implementación del proyecto.

---

## 13. Mejoras futuras y alcance posterior

A continuación se detallan tanto las funcionalidades dejadas fuera del alcance inicial de la primera fase como las posibles mejoras y refactorizaciones a contemplar en fases posteriores del proyecto:

* **Infografías de recetas:** Generación de infografías visuales a partir de los datos de las recetas.
* **Documentos PDF:** Generación de documentos PDF con la información de las recetas.
* **Exportación de listas de la compra a TXT:** Exportación de las listas de la compra a archivos de texto para poder utilizarlas, por ejemplo, con Google Keep.
* **Documentación con Swagger:** Activación e integración completa de OpenAPI/Swagger para la exploración interactiva de endpoints.

### Mejoras futuras y líneas de trabajo posteriores

* **Pruebas de integración con base de datos real:** Implementación de una suite de tests de integración apoyada en una instancia real o embebida de MongoDB (MongoDB In-Memory Server) para validar las consultas Mongoose y los índices sin recurrir a *mocks*.
* **Paginación y ordenación avanzada:** Añadir parámetros de paginación (`limit`, `page`/`cursor`) y opciones de ordenación dinámica en los listados de recetas.
* **Evolución del modelo de autoría y propiedad:** Ampliar el modelo de permisos para que usuarios no administradores puedan crear y ser propietarios de sus propias recetas (`owner`), permitiéndoles gestionar la visibilidad y autorizaciones de sus creaciones.