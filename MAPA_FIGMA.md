# Mapa del diseño: de Figma a React

Equipo: 3 · Emprendimiento: Dulce Rincón (calendario de adviento) · Figma: https://www.figma.com/design/NxmqfRLUg4tT1I1OG5RgeG

Va en la raíz del repositorio. Se llena **antes de programar** y se actualiza al terminar.

## 1. Pantalla

| Frame de Figma | Componente raíz | Qué ve el cliente (2 líneas) |
|---|---|---|
| `Home Desktop 1440 · Calendario de Adviento · Escritorio` | `App` | El título de la campaña con la cuenta regresiva, 24 puertas para abrir (una por día) y el resumen de las puertas abiertas. |
| `Día 01 · Un comienzo muy dulce` … `Día 24 · Una Nochebuena deliciosa` | `DoorModal` (dentro de `App`) | La ventana con la recompensa y la descripción del día, con botones para ir al día anterior o al siguiente. |

## 2. Componentes

Una fila por componente de React. Lo que se repite en Figma (◇ componente con instancias) es un solo componente.

| Componente de Figma (capa) | Componente de React | Props (nombre: tipo) | ¿`children`? | ¿Se repite? | Dueño (integrante) |
|---|---|---|---|---|---|
| `Header` | `Header` | ninguna | No | No | Nicolas Garcia |
| `ShareBar` | `ShareBar` | `mensaje: string` | No | No | Nicolas Garcia |
| `Footer` | `Footer` | ninguna | No | No | Nicolas Garcia |
| `Section «Calendario de adviento» y «Tus puertas abiertas»` | `Seccion` | `titulo: string` | Sí | Sí (2 usos) | Solange Villegas |
| `AdventGrid` | `AdventGrid` | `puertas: array`, `abiertas: array`, `onAbrir: function` | No | No | Solange Villegas |
| `Door` | `Door` | `puerta: object`, `abierta: boolean`, `onAbrir: function` | No | Sí (24) | Solange Villegas |
| `Filtro` | `Filtro` | `opciones: array`, `activo: string`, `onCambiar: function` | No | No | Leonel Aguirre |
| `Resumen «Tus puertas abiertas»` | `Resumen` | `puertas: array`, `abiertas: array`, `onReiniciar: function` | No | No | Leonel Aguirre |
| `CampaignTitle` | `CampaignTitle` | `campana: object` | No | No | Estefano Ramirez |
| `Countdown` | `Countdown` | ninguna (calcula los días) | No | No | Estefano Ramirez |
| `DoorModal` | `DoorModal` | `puerta: object`, `total: number`, `imagen: string`, `imagenAlt: string`, `onCerrar`, `onAnterior`, `onSiguiente: function` | No | No | Estefano Ramirez |
| `Button` | `Button` | `variante: string`, `onClick: function` | Sí | Sí | Estefano Ramirez |

`App` (Estefano Ramirez) es la dueña del estado: `abiertas`, `diaActivo` y `filtro`.

## 3. Datos y acción principal

| Pregunta | Respuesta |
|---|---|
| ¿Qué ofrece el emprendimiento y en qué archivo de `src/data/` están esos datos? (R1, R3) | Un calendario de adviento con 24 sorpresas dulces, una por día. Los datos están en `src/data/puertas.js` (día, título, recompensa y descripción). |
| ¿Qué campo de cada elemento es su `key`? (no el índice) | `puerta.id` |
| ¿Cuál es la acción principal del negocio? (el botón, R4) | Abrir la puerta del día (botón de `Door`). |
| ¿Qué cambia en la pantalla después y quién es el dueño de ese dato? | La puerta aparece abierta, sube el contador del resumen y se abre el modal del día. El dueño es `App` (estado `abiertas`). |
| ¿Qué prop de evento sube el aviso (`onAlgo`) y qué otro componente muestra el resultado? | `onAbrir` en `Door`; el resultado lo muestran `Resumen` y `DoorModal`. |
| ¿Qué parte cambia según los datos (agotado, vacío, sin resultados…)? (R5) | `AdventGrid` muestra «Sin resultados» si el filtro no deja puertas, y `Resumen` muestra «Aún no abres ninguna puerta» si no hay abiertas. |
| ¿Cómo se filtra la lista y con qué control (`aria-pressed`, `select`, `input`)? (R6) | Con tres botones en `Filtro` (Todas, Abiertas, Sin abrir) que usan `aria-pressed`; la lista `visibles` se calcula en `App` con `filter`. |
| ¿Qué efecto tiene la app, cuáles son sus dependencias y si lleva limpieza? (R7) | `App` cambia `document.title` con el número de puertas abiertas; dependencia `[abiertas.length]`, con limpieza que restaura el título. `Countdown` usa un intervalo con limpieza. |

## 4. Estilos de la marca (R2)

| Pregunta | Respuesta |
|---|---|
| Colores, tipografías y espaciados de la marca (variable CSS → valor) | `--rosa` #fbeaf0 · `--rosa-fuerte` #f0c9d6 · `--crema` #fff8f3 · `--gris` #f1efe8 · `--vino` #4b1528 · `--vino-medio` #6b2a40 · `--texto` #3a1020 · `--texto-suave` #6a3a4b · `--borde` #d9a9bb · `--fuente-titulo` Playfair Display · `--fuente-texto` Inter · `--espacio-s/m/l/xl` 8 / 16 / 24 / 48 px · `--radio` 12px · `--ancho-max` 1120px |
| Qué Auto layout pasa a `flex` y cuál a `grid` | `flex`: Header, Footer, ShareBar, Filtro, Countdown, Seccion y la barra del modal. `grid`: la cuadrícula de 24 puertas (`AdventGrid`, 2/3/4/6 columnas según el ancho), el título con imagen (`CampaignTitle`) y la lista del resumen. |
| Módulo de cada componente y sus clases (por ejemplo `ProductCard.module.css` → `.card`, usado como `className={styles.card}`) | Un `.module.css` por componente en `src/components/`, por ejemplo `Door.module.css` → `.puerta`, usado como `className={styles.puerta}`. |
| Contraste del texto principal (DevTools) | `--texto` #3a1020 sobre `--crema` #fff8f3: 15.67:1 (calculado; falta confirmarlo con el selector de color de DevTools). |

## 5. Revisión con los 8 criterios (al terminar la parte A)

Cada integrante revisa **sus** componentes, en su propia tabla. «Antes» es lo que tenían (cópienlo literal), «Después» la corrección y el commit.

### Nicolas Garcia (Header, ShareBar, Footer)

| # | Criterio | Componente | Antes | Después (commit) |
|---|---|---|---|---|
| 1 | Nombres: PascalCase del negocio, no el nombre de la capa (`Frame23`) | | | |
| 2 | Props: el nombre del dato o un objeto | | | |
| 3 | Pureza: los datos llegan por props | | | |
| 4 | Contenedores y listas: `children`; listas con `map` y `key` estable | | | |
| 5 | Semántica: `header`, `main`, `section`, `article`, `button` | | | |
| 6 | ARIA e imágenes: `alt`, nombre accesible, `id` con `useId`, botones repetidos con nombre propio, `aria-pressed` | | | |
| 7 | Estado y efectos: en su dueño, reemplazado y no mutado; lo que se calcula no se guarda; efectos con dependencias y limpieza | | | |
| 8 | Archivos: un componente por archivo, rutas con `./`, datos en `src/data/`, un `.module.css` por componente | | | |

### Solange Villegas (Seccion, AdventGrid, Door)

| # | Criterio | Componente | Antes | Después (commit) |
|---|---|---|---|---|
| 1 | Nombres: PascalCase del negocio, no el nombre de la capa (`Frame23`) | | | |
| 2 | Props: el nombre del dato o un objeto | | | |
| 3 | Pureza: los datos llegan por props | | | |
| 4 | Contenedores y listas: `children`; listas con `map` y `key` estable | | | |
| 5 | Semántica: `header`, `main`, `section`, `article`, `button` | | | |
| 6 | ARIA e imágenes: `alt`, nombre accesible, `id` con `useId`, botones repetidos con nombre propio, `aria-pressed` | | | |
| 7 | Estado y efectos: en su dueño, reemplazado y no mutado; lo que se calcula no se guarda; efectos con dependencias y limpieza | | | |
| 8 | Archivos: un componente por archivo, rutas con `./`, datos en `src/data/`, un `.module.css` por componente | | | |

### Leonel Aguirre (Filtro, Resumen)

| # | Criterio | Componente | Antes | Después (commit) |
|---|---|---|---|---|
| 1 | Nombres: PascalCase del negocio, no el nombre de la capa (`Frame23`) | `Filtro`, `Resumen` | `const Filtro`, `const Resumen` | Sin cambios |
| 2 | Props: el nombre del dato o un objeto | `Filtro`, `Resumen` | `{ opciones, activo, onCambiar }`, `{ puertas, abiertas, onReiniciar }` | Sin cambios |
| 3 | Pureza: los datos llegan por props | `Filtro`, `Resumen` | Los datos llegan por props y no se modifican | Sin cambios |
| 4 | Contenedores y listas: `children`; listas con `map` y `key` estable | `Filtro`, `Resumen` | `key={opcion.id}`, `key={puerta.id}` | Sin cambios |
| 5 | Semántica: `header`, `main`, `section`, `article`, `button` | `Filtro`, `Resumen` | `<button type="button">`, `<ul>` y `<li>` | Sin cambios |
| 6 | ARIA e imágenes: `alt`, nombre accesible, `id` con `useId`, botones repetidos con nombre propio, `aria-pressed` | `Filtro` | ``className={`${styles.opcion} ${activo === opcion.id ? styles.activa : ""}`}`` | `aria-pressed={activo === opcion.id}` (ce2f90a); se quita `.activa` (f1452c5) |
| 6 | ARIA e imágenes: el contador se anuncia al cambiar | `Resumen` | `<p className={styles.contador}>` | `<p className={styles.contador} aria-live="polite">` (3fc41f1) |
| 7 | Estado y efectos: en su dueño, reemplazado y no mutado; lo que se calcula no se guarda; efectos con dependencias y limpieza | `Filtro`, `Resumen` | Sin estado propio; `abiertasLista` se calcula, no se guarda | Sin cambios |
| 8 | Archivos: un componente por archivo, rutas con `./`, datos en `src/data/`, un `.module.css` por componente | `Filtro`, `Resumen` | Un componente y un `.module.css` cada uno; rutas con `./` | Sin cambios |

### Estefano Ramirez (DoorModal, CampaignTitle, Countdown, Button)

| # | Criterio | Componente | Antes | Después (commit) |
|---|---|---|---|---|
| 1 | Nombres: PascalCase del negocio, no el nombre de la capa (`Frame23`) | | | |
| 2 | Props: el nombre del dato o un objeto | | | |
| 3 | Pureza: los datos llegan por props | | | |
| 4 | Contenedores y listas: `children`; listas con `map` y `key` estable | | | |
| 5 | Semántica: `header`, `main`, `section`, `article`, `button` | | | |
| 6 | ARIA e imágenes: `alt`, nombre accesible, `id` con `useId`, botones repetidos con nombre propio, `aria-pressed` | | | |
| 7 | Estado y efectos: en su dueño, reemplazado y no mutado; lo que se calcula no se guarda; efectos con dependencias y limpieza | | | |
| 8 | Archivos: un componente por archivo, rutas con `./`, datos en `src/data/`, un `.module.css` por componente | | | |
