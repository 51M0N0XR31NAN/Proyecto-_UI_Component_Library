# Manual del código: Rick & Blog

## 1. Idea general

El proyecto es un workspace de Angular con dos partes:

- **`ui-lib`**: librería con las piezas visuales. Sus componentes empiezan por `ui-`.
- **`demo-app`**: la aplicación. Usa esas piezas y consulta la API de Rick and Morty.

El recorrido de los datos es:

`Usuario → URL → Página → Servicio → API → Signal → Pantalla`

## 2. Conceptos que usa el código

| Concepto | Qué hace |
| --- | --- |
| Standalone | El componente declara sus propios `imports`, sin `NgModule`. |
| `signal` | Guarda un valor que actualiza la pantalla cuando cambia. |
| `computed` | Calcula un valor a partir de otras signals. |
| `input()` | Recibe datos del componente padre. |
| `output()` | Avisa al padre de que algo pasó. |
| `effect` | Ejecuta una acción cuando cambian las signals que lee. |
| OnPush | Angular revisa el componente solo cuando hace falta. |
| `Observable` | Representa una respuesta que llega después, como una petición. |

## 3. Librería (`projects/ui-lib/src`)

| Parte | Función |
| --- | --- |
| `public-api.ts` | Define qué puede importar la app. |
| `header` | Logo, título, buscador con sugerencias y selector de categoría. |
| `rail` | Barra de accesos: lateral en computador, inferior en celular. |
| `sidebar` | Filtros por categoría, estado y especie. |
| `post-card` | Tarjeta que muestra un personaje, ubicación o episodio. |
| `button` | Botón con variantes, tamaños y evento `clicked`. |
| `footer` | Pie de página. |

### Cómo funciona el encabezado

`category` y `term` se calculan leyendo la URL. Por eso el selector y el buscador siempre coinciden con la página actual. Al enviar el formulario, `go()` navega, por ejemplo, a `/personajes?name=rick`.

## 4. Aplicación (`projects/demo-app/src/app`)

### Configuración

- **`app.config.ts`**: activa HTTP y el enrutador. `withComponentInputBinding()` convierte los datos de la URL en `input()` de la página.
- **`app.routes.ts`**: relaciona cada dirección con un componente. `Home` es el marco común y las páginas cambian dentro de `<router-outlet />`.
- **`app.routes.server.ts`**: indica que las páginas se dibujan en el navegador.

### Modelos (`core/models`)

`rick-morty.model.ts` describe la forma de los datos: `CharacterDto`, `LocationDto` y `EpisodeDto`. Gracias a esto no se necesita `any`.

### Servicios (`core/services`)

**`RickMortyService`** es el único que habla con la API.

| Método | Qué hace |
| --- | --- |
| `load()` | Pide un listado y guarda carga, resultados o error en `state`. |
| `getRandomCharacters()` | Trae personajes al azar para Explora. |
| `getDetail()` | Trae la ficha de un elemento. |
| `suggest()` | Devuelve hasta 6 nombres para el buscador. |
| `toCard()` y `toDetail()` | Traducen la respuesta de la API al formato de pantalla. |

Dos detalles importantes:

- `switchMap` cancela la petición anterior, así una respuesta vieja no pisa a una nueva.
- La API responde 404 si no encuentra nada. El servicio lo trata como "sin resultados".

**`HistoryService`** guarda hasta 30 entradas en `localStorage`. `add()` pone la más reciente al inicio sin repetir direcciones y `clear()` las borra.

### Páginas (`pages`)

| Carpeta | Qué muestra |
| --- | --- |
| `home` | El marco: encabezado, barras, contenido y pie. Conecta las sugerencias. |
| `inicio` | Logo, accesos y resumen de la serie. |
| `explorer` | Cuatro personajes al azar y el botón "Cargar otros". |
| `catalogo` | Listados con filtros y páginas. Sirve para las tres categorías. |
| `detalle` | La ficha del elemento elegido. |
| `historial` | Consultas anteriores, con opción de borrarlas. |

## 5. Ejemplo completo: buscar "rick"

1. Escribes en el buscador y `Home` espera 300 ms antes de pedir sugerencias.
2. Presionas Enter y la URL pasa a `/personajes?name=rick`.
3. `Catalogo` recibe `name` como `input()`.
4. Su `effect` llama a `load()` y registra la consulta en el historial.
5. El servicio consulta la API y actualiza `state`.
6. La plantilla muestra "Cargando", el error o las tarjetas.

## 6. Estilos

- **`tailwind.config.js`**: define los colores `neon` y `royal`.
- **`styles.css`**: estilos globales y el fondo `.space-bg`.
- **Archivos `.css` de cada página**: agrupan clases de Tailwind con `@apply`.
- **`public/img`**: guarda `logo.png` y `fondo.jpg`.

## 7. Si algo falla

| Problema | Qué revisar |
| --- | --- |
| Un cambio de `ui-lib` no se ve | Ejecuta `npx ng build ui-lib` o deja abierto `npm run watch:lib`. |
| No sale una imagen | Revisa nombre y carpeta en `public/img`. |
| No cargan los datos | Revisa la conexión y la pestaña Network del navegador. |

## 8. Pendiente frente a la guía

Faltan la tabla con skeleton, el modal con `ui-card`, las acciones "Ver detalle" y "Eliminar", el uso de `model()` y la actualización de las pruebas.
