# CEICOL UI Theme System

[![versión](https://img.shields.io/github/v/tag/ceicol/theme-ceicol?label=versión&sort=semver)](https://github.com/ceicol/theme-ceicol/tags)

Sistema de diseño centralizado para el ecosistema de aplicaciones de CEICOL. Construido sobre **Material UI v5+**, este paquete provee una integración "Plug & Play" con los tokens de marca, tipografía, escala de espaciado, paleta de color semántica y variantes de componentes de CEICOL.

## Requisitos

- React >= 18 (desarrollado y probado con **React 19**)
- @mui/material >= 5 (desarrollado y probado con **MUI 9**)
- @emotion/react
- @emotion/styled

## Instalación y actualización

Se distribuye a través de Git usando **tags de versión inmutables**: cada tag entrega siempre el mismo código compilado.

```bash
npm install git+https://github.com/ceicol/theme-ceicol.git#v0.41.1
```

Para actualizar, cambia el tag por la versión deseada (ver el badge de arriba o la pestaña Tags del repositorio):

```bash
npm install git+https://github.com/ceicol/theme-ceicol.git#v0.41.1
```

### Dependencias peer (obligatorio)

```bash
npm install @mui/material @emotion/react @emotion/styled
```

### Tipografías (requerido)

El sistema **no instala fuentes por NPM**; se cargan vía Google Fonts para garantizar consistencia entre proyectos. Incluir en el `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@600;700;800&family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
  rel="stylesheet"
/>
```

Sin este paso, el tema no se verá correctamente.

## Quick Start

Envuelve la aplicación con `ThemeProvider` y `CssBaseline`:

```tsx
import { ThemeProvider, CssBaseline } from '@mui/material';
import { AppTheme } from 'theme-ceicol';

const App = () => (
  <ThemeProvider theme={AppTheme}>
    <CssBaseline />
    <TuAplicacion />
  </ThemeProvider>
);
```

## Manual de tokens

### 1. Paleta de colores

Los colores son accesibles vía `color="..."` en componentes o `palette.nombre` en `sx`.

| Nombre semántico | Rol | Propiedades |
| --- | --- | --- |
| **`primary`** | Azul de marca | `.main` `.light` `.dark` `.bg` |
| **`secondary`** / **`accent`** | Turquesa — acción y datos | `.main` `.light` `.bg` |
| **`tech`** | Cian/sky — dataviz, glows y detalles en modo oscuro | `.main` `.light` `.dark` `.bg` |
| **`success`** | Verde — éxito | `.main` `.light` `.bg` |
| **`warning`** | Ámbar — advertencia | `.main` `.light` `.bg` |
| **`error`** | Rojo — error / destructivo | `.main` `.light` `.bg` |
| **`info`** | Azul informativo | `.main` `.light` `.bg` |
| **`contrast`** | Fondo de énfasis (footer, secciones oscuras) | `.main` `.light` |
| **`surface`** | Superficies para temas oscuros de producto | `.brand` (#0a2530) `.slate` (#0f172a) `.deep` (#020617) |

```tsx
<Button color="primary">Continuar</Button>
<Box sx={{ bgcolor: 'accent.bg', color: 'accent.main' }}>Contenido</Box>
```

### 2. Tipografía

Tres familias, cada una con rol exclusivo: **Big Shoulders Display** (títulos), **Inter** (cuerpo e interfaz), **JetBrains Mono** (valores técnicos). Se usan con las variantes estándar de MUI.

| Variante | Familia | @375 → @1440 | Uso |
| --- | --- | --- | --- |
| `h1` | Big Shoulders | 40 → 72 | Título de pantalla / hero |
| `h2` | Big Shoulders | 32 → 38 | Título de sección |
| `h3` | Big Shoulders | 26 → 30 | Subtítulo |
| `h4` | Big Shoulders | 20 → 24 | Subtítulo de sección |
| `h5` | Big Shoulders | 16 → 18 | Título compacto: panel, collapse, tarjeta |
| `h6` | Big Shoulders | 16 fijo | El más pequeño en display |
| `body1` | Inter | 16 fijo | Texto de cuerpo |
| `body2` | Inter | 18 fijo | Lectura destacada |
| `overline` | Inter | 14 fijo | Etiqueta de categoría (uppercase) |
| `caption` | Inter | 14 fijo | Texto de apoyo (labels, fechas) |

**La rampa son seis niveles**, no cuatro. `h5` y `h6` no son huecos de MUI que
CEICOL deje sin usar: llenan un salto medido. La razón entre escalones era
regular en 1.24 y saltaba a **1.63** entre `h3` y `h4`, y `h4` medía lo mismo
que `body2` — el encabezado más pequeño y el cuerpo grande se distinguían solo
por familia y peso.

**`subtitle1` y `subtitle2` no existen** en este theme: están fuera de `variant=`
y TypeScript los rechaza. Usa `body1` y `caption`.

**`body2` tiene dos puertas, y son distintas a propósito.** Esos 18 px son lo
que recibe quien escribe `<Typography variant="body2">`. El slot
`theme.typography.body2` vale **14 px**, porque no es solo un nombre del
vocabulario: es lo que **diez componentes de MUI leen por dentro** para vestir
su propio texto sin que nadie escriba nada — `TableCell` lo reparte en cada
celda de cada tabla, y también lo leen `Alert`, `MenuItem`, `PaginationItem`,
`Slider`, `SnackbarContent`, `StepLabel`, `Table`, `TablePagination` y
`ListItemText`.

Mientras el slot llevó los 18, esos diez recibían una decisión que nadie tomó
para ellos: una tabla entera a 18 px sin un solo número escrito en el producto.
Ahora el slot lleva lo que su papel pide y `variant="body2"` sigue valiendo 18.

La única forma que no distingue las dos puertas es `sx={{ typography: 'body2' }}`,
que lee el slot y recibe 14. Para lectura destacada, usa `variant`.

`check:mui-parity` comprueba esto: si el theme mueve un slot que algún
componente de MUI lee y no separa las dos puertas, falla y dice quiénes lo leen.

**El nivel de encabezado no sale del tamaño.** `variant` elige el aspecto y
`component` el elemento: `variant="h4"` sin `component` pinta un `<h4>` esté
donde esté en el documento. Pasa el nivel que le toque por su posición:

```tsx
<Typography variant="h4" component="h2">Título de la sección</Typography>
```

```tsx
<Typography variant="h1">Territorio, datos y decisiones</Typography>
<Typography variant="body1">Texto de cuerpo.</Typography>
<Typography variant="overline">Servicios</Typography>
```

#### El suelo de la escala: `xs` para texto, `xxs` como mínimo absoluto

| Token | Tamaño | Para qué |
| --- | --- | --- |
| `xs` | 12 px | **Suelo del texto corrido.** Captions, metadatos, cualquier cosa que se lea como frase. |
| `xxs` | 10,4 px | **Mínimo absoluto, solo microetiqueta**: una o dos palabras, mayúsculas, con `letter-spacing`. |
| `xxxs` | 8,8 px | **Deprecado, se retira en `1.0`.** Migrar a `xxs`. |

`xxxs` se va porque 8,8 px no se lee, y porque el sistema lo estaba autorizando
sin querer: su comentario en la fuente decía «~9px» y el espécimen de la
documentación lo pintaba con una frase completa, igual que `body`. Un producto
lo aplicó a 366 elementos y ninguna comprobación protestó — el verificador
confirma que el valor **salga de la escala**, no que la escala tenga sentido.

Ese es el criterio general: si un tamaño no se puede enseñar con su uso real,
no debería estar publicado.

### 3. Layout (espaciado y bordes)

```ts
import { spacingConstants, borderRadius } from 'theme-ceicol';
```

**Espaciado (`spacingConstants`):** `xxs` 4px · `xtight` 6px · `xs` 8px · `xsm` 12px · `sm` 16px · `md` 24px · `lg` 40px · `xl` 80px · `xxl` 140px

**Bordes (`borderRadius`):** `xs` 4px · `sm` 6px · `md` 12px · `lg` 18px · `xl` 24px · `xxl` 54px · `round` 50% · `pill` 9999px

```tsx
<Box sx={{ p: spacingConstants.md, borderRadius: borderRadius.lg }} />
```

También accesibles desde el tema: `theme.customSpacing`, `theme.customShape`.

### 4. Efectos y sombras

```ts
import { shadows, glassEffect } from 'theme-ceicol';
```

**Sombras (`shadows`):** `sm` · `md` · `lg` · `premium` · `glow` (halo turquesa) · `glowTech` (glow cian brillante)

Son **sombras crudas**: valores fijos de claro, para efectos de marca puntuales. **Para una superficie de UI usa el rol**, `var(--cei-elevation-1)` · `-2` · `-3`, que voltea con el tema: en oscuro la cruda no se ve.

**Las superficies de MUI ya usan los roles.** La elevación de un `Paper` va al rol que le toca por su función: de 1 a 3, reposo (`Paper`, `Card`, `Accordion`); de 4 a 12, flotante (`AppBar`, `Snackbar`, `Menu`, `Popover`, `Select`); de 13 a 24, overlay (`Drawer`, `Dialog`). En oscuro el tema quita además el degradado blanco con el que MUI aclara cada `Paper` según su elevación: la superficie es la de su token (`--cei-bg-raised`) y la elevación la dan la sombra y el borde.

**Glassmorphism:** para superficies translúcidas que se **adaptan al tema** usa los roles `--cei-bg-glass*` o el primitivo `.cei-glass` (ver la sección [Temas](#temas-claro--oscuro-capa-semántica)). El helper JS `glassEffect` (estático) se mantiene para casos legacy.

```tsx
<Box sx={{ ...glassEffect, boxShadow: shadows.premium }} />
```

### 5. Animaciones

Movimiento rápido y directo, acorde a la personalidad de la marca.

```ts
import { transitionStyles } from 'theme-ceicol';
```

- **`transitionStyles.fast`** — 150ms. Hovers y microinteracciones.
- **`transitionStyles.normal`** — 250ms. Cambios de estado.
- **`transitionStyles.slow`** — 300ms. Reveals y transiciones mayores.

```tsx
<Box sx={{ transition: transitionStyles.fast, '&:hover': { transform: 'translateY(-2px)' } }} />
```

### 6. Variantes de botón

| Variante | Uso |
| --- | --- |
| **`cei-primary`** | Acción principal (azul de marca) |
| **`cei-secondary`** | Acción secundaria (fondo claro con borde) |
| **`cei-ghost`** | Acción terciaria / cancelar (solo texto) |
| **`cei-destructive`** | Acciones irreversibles (rojo) |
| **`cei-large`** | CTA de hero o de sección |

```tsx
<Button variant="cei-primary">Enviar consulta</Button>
<Button variant="cei-ghost">Cancelar</Button>
<Button variant="cei-large">Comenzar ahora</Button>
```

### 7. Compatibilidad con theme-gaia

Para facilitar la migración de productos que consumen `theme-gaia`, el tema también reexpone el vocabulario genérico de Gaia con los valores de CEICOL, de modo que baste **cambiar el import**:

- Claves de paleta: `tertiary`, `cta`, `green`, `brown`, `link`.
- Variantes de botón: `gaia-cta-contained`, `gaia-cta-outlined`, `gaia-icon-glass`, `gaia-icon-outline`.
- Botones de mapa de región: `gaia-amazonia`, `gaia-panamazonia`, `gaia-macroterritorio` (círculo con gradiente + etiqueta flotante), recoloreados a la gama CEICOL con tres tonos distinguibles (turquesa / azul / ámbar).
- Variantes tipográficas: `h1xxlBold`, `bodyxlRegular`, y el resto de la escala de Gaia.

Estas claves están marcadas como deprecadas; los proyectos nuevos deben usar la API principal de CEICOL.

#### Migrar de la capa compat

Las claves de paleta son **alias literales**: mismo hexadecimal, dígito a dígito, así que el canje no mueve el píxel.

| Deprecado | CEICOL | Nota |
|---|---|---|
| `cta` · `green` · `link` | `primary` | `green.button` es `primary.dark` |
| `tertiary` · `brown` | `contrast` | `brown.light` es `--cei-fg-muted`, que **sí** voltea con el tema |

Las **variantes de botón** no son alias: es un componente por otro, y el relleno, el radio o la sombra pueden diferir. Se comparan en pantalla.

| Deprecado | CEICOL |
|---|---|
| `gaia-cta-contained` | `cei-primary` |
| `gaia-cta-outlined` | `cei-secondary` |
| `gaia-icon-glass` | `cei-icon-glass` |
| `gaia-icon-outline` | `cei-icon-outline` |
| `gaia-amazonia` · `gaia-panamazonia` · `gaia-macroterritorio` | **sin equivalente** — ver abajo |

Las **variantes tipográficas** tampoco son un renombrado: la escala compat cruza tamaño y peso en un solo nombre, y la API de CEICOL separa los dos ejes. El escalón sale de `variant`; el peso, de `sx`:

```tsx
// antes                          // ahora
<Typography variant="h3Medium">   <Typography variant="h4" sx={{ fontWeight: 500 }}>
```

Equivalencia por familia y tamaño: display 64/52/40 → `h1`, 36/32 → `h2`, 28/24 → `h3`, 18 → `h4`; cuerpo 24/18 → `body2`, 16 → `body1`, 14 → `caption`. Cada nombre compat lleva su equivalente en el `@deprecated` de sus tipos.

#### La escala son seis niveles desde `0.37.0`, y `subtitle1`/`subtitle2` no existen

La jerarquía de encabezados de CEICOL son **seis niveles**, los seis en Big Shoulders Display. `h5` y `h6` entraron en `0.37.0` para llenar el hueco entre `h4` y el cuerpo — ver la entrada de esa versión en el `CHANGELOG.md`:

| | Familia | Peso | Tamaño |
|---|---|---|---|
| `h1` | Big Shoulders Display | 800 | `clamp(2.5rem … 4.5rem)` |
| `h2` | Big Shoulders Display | 800 | `clamp(2rem … 2.375rem)` |
| `h3` | Big Shoulders Display | 700 | `clamp(1.625rem … 1.875rem)` |
| `h4` | Big Shoulders Display | 700 | `clamp(1.25rem … 1.5rem)` |
| `h5` | Big Shoulders Display | 700 | `clamp(1rem … 1.125rem)` |
| `h6` | Big Shoulders Display | 600 | `1rem` |

> Una nota de `0.35.0` anunciaba desactivar `h5` y `h6` en el `1.0`. **Quedó retirada en `0.37.0`**: son los dos escalones que llenan el hueco de la rampa, no slots de Material filtrándose. Si vienes de esa nota, la migración es al revés de lo que decía — `h4` en un texto que pide 16–18 px va a `h5`.

Los que **no** existen son dos, y esos sí los declara MUI sin que CEICOL los defina, así que devuelven valores de **Material Design en la tipografía de cuerpo**:

| | Hoy devuelve | Usa en su lugar |
|---|---|---|
| `subtitle1` | Inter 400 · 16 px | `body1` — es casi idéntico, solo cambia el interlineado |
| `subtitle2` | Inter 500 · 14 px | `caption` |

**Se desactivarán en `1.0`** con `subtitle1: false` en el augment de tipos, para que TypeScript los rechace en vez de dejarlos filtrar Material.

> Y ojo con el cuerpo, porque va al revés de la convención de MUI: en CEICOL **`body2` es 18 px y `body1` es 16 px**. Un `{ xs: 'body2', md: 'body1' }` deja el texto más grande en móvil que en escritorio.

Y si tu producto repite el mismo estilo de texto muchas veces —un título de tarjeta, la cabecera de un panel—, eso no es un nivel que le falte al sistema: **es un componente tuyo**. Encapsúlalo una vez con la variante que corresponda más el peso que necesites, en vez de repetir el `sx`.

#### Qué avisa y qué no

El `@deprecated` de los tipos **solo lo marca el editor donde hay acceso a propiedad** —`theme.palette.cta.main`, `theme.typography.h3Medium`—. En las formas de cadena, que son la mayoría de los usos, **no avisa nada**:

```tsx
<Typography variant="h3Medium">      // sin aviso
<Typography color="cta">             // sin aviso
sx={{ color: "cta.main" }}           // sin aviso
sx={{ typography: "h3Medium" }}      // sin aviso
```

Es una limitación de TypeScript, no del tema: ahí el valor es un literal dentro de una unión de cadenas, no una referencia a un símbolo. Para cazar esas formas, añade estas reglas al ESLint del producto:

```js
// eslint.config.js
const COMPAT_TIPO = "h1xxlBold|h1xlBold|h1lgBold|h1Bold|h2xxlSemibold|h2xxlMedium|h2lgMedium|h2Bold|h3xxlSemibold|h3xlRegular|h3xlSemibold|h3xlMedium|h3lgSemibold|h3Medium|bodyxxlRegular|bodyxxlRegularSpacing|bodyxxlSemiboldSpacing|bodyxlBoldSpacing|bodyxlSemibold|bodyxlMedium|bodyxlMediumSpacing|bodyxlRegular|bodylgMedium|bodylgRegular|bodyRegular|bodyRegularSpacing|bodyMedium";

"no-restricted-syntax": ["error",
  { selector: `Literal[value=/^(${COMPAT_TIPO})$/]`,
    message: "theme-ceicol: tipografía compat deprecada. Se retira en 1.0." },
  { selector: "Literal[value=/^gaia-(cta-contained|cta-outlined|icon-glass|icon-outline|amazonia|panamazonia|macroterritorio)$/]",
    message: "theme-ceicol: variante de botón deprecada." },
  { selector: "JSXAttribute[name.name=/^(color|bgcolor)$/] Literal[value=/^(cta|green|brown|link|tertiary)$/]",
    message: "theme-ceicol: clave de paleta deprecada." },
  { selector: "Literal[value=/^(cta|green|brown|link|tertiary)\\.(main|light|dark|button|glass|contrastText)$/]",
    message: "theme-ceicol: clave de paleta deprecada." },
],
```

Buscar el literal entrecomillado **en cualquier posición** y no solo en el atributo es deliberado: en un producto real conviven `variant="h3Medium"`, `variant={"h3Medium"}` y `sx={{ typography: "h3Medium" }}`, y un patrón que solo mire el atributo deja fuera un 22 % de los usos.

#### Los botones de mapa de región no tendrán equivalente

`gaia-amazonia`, `gaia-panamazonia` y `gaia-macroterritorio` **se retiran sin sustituto en el sistema**: un distintivo de territorio es del dominio de un visor geográfico, no de la marca.

Sus degradados eran los tokens del sistema escritos a mano, así que un producto que los necesite se construye el componente con ellos:

```tsx
// turquesa → accent · azul → primary · ámbar → warning
background: `radial-gradient(54.15% 54.15% at 46% 46%,
  var(--cei-${tono}-light) 76.92%, var(--cei-${tono}) 100%)`
```

## Temas: claro / oscuro (capa semántica)

Sobre los tokens crudos (`--cei-*`), el sistema expone una **capa semántica de roles** (`theme-ceicol/semantic.css`). Los componentes consumen *roles* (el fondo de página, el texto de cuerpo, un borde…) en vez de colores concretos, y **un tema no es más que una reasignación de esos roles**. Cambiar de tema no toca ningún componente.

```css
@import 'theme-ceicol/tokens.css';    /* 1. tokens crudos (valores de marca) */
@import 'theme-ceicol/semantic.css';  /* 2. roles: mapa claro + bloque [data-theme="dark"] */
```

Activar el tema oscuro con un atributo en `<html>`:

```js
document.documentElement.setAttribute('data-theme', 'dark'); // o 'light'
```

Para evitar el parpadeo (FOUC), fija el atributo con un script inline en el `<head>` antes de pintar, leyendo `localStorage` y/o `prefers-color-scheme`.

**Roles disponibles** (úsalos en los componentes en lugar de los tokens crudos):

| Rol | Uso | ¿Voltea? |
| --- | --- | --- |
| `--cei-bg` | Fondo de página | sí |
| `--cei-bg-raised` | Tarjetas, superficies elevadas | sí |
| `--cei-bg-sunken` | Secciones alternadas | sí |
| `--cei-bg-table-head` | Cabecera de tabla: un 5 % de `--cei-fg` sobre `--cei-bg-raised` | sí |
| `--cei-bg-inverse` | Banners / secciones oscuras | no (estable) |
| `--cei-bg-footer` | Footer | sí |
| `--cei-fg` | Texto de cuerpo | sí |
| `--cei-fg-strong` | Títulos / máximo énfasis | sí |
| `--cei-fg-muted` | Texto secundario | sí |
| `--cei-fg-on-inverse` · `--cei-fg-on-brand` | Texto sobre superficie oscura / sobre marca | estable |
| `--cei-fg-success` · `-warning` · `-error` · `-info` · `-accent` · `-primary` · `-neutral` | Texto, icono o trazo de estado: el tono cuando tiene que leerse | sí |
| `--cei-line` · `--cei-line-strong` | Bordes | sí |
| `--cei-brand` · `--cei-brand-hover` | Color de marca interactivo | sí |
| `--cei-elevation-1` · `-2` · `-3` | Sombras por nivel | sí |
| `--cei-scrim-soft` · `--cei-scrim` · `--cei-scrim-strong` · `--cei-scrim-heavy` | Velos sobre imagen, mapa o detrás de un modal | sí |

### Velos: usa el rol, no un `rgba` a mano

Un velo oscurece lo que hay detrás para que el texto encima se lea. Hay cuatro peldaños y **voltean con el tema**:

| Rol | Para qué |
| --- | --- |
| `--cei-scrim-soft` | Insinúa separación: hover sobre una tarjeta con imagen |
| `--cei-scrim` | Uso general sobre imagen o mapa |
| `--cei-scrim-strong` | Detrás de un modal o panel |
| `--cei-scrim-heavy` | Texto largo sobre fotografía a sangre; visor a pantalla completa |

```css
.mi-portada__velo { background: var(--cei-scrim-heavy); }
```

En Tailwind son `bg-scrim-soft`, `bg-scrim`, `bg-scrim-strong` y `bg-scrim-heavy`. Para el extremo transparente de un degradado no hay token ni hace falta: `transparent`.

**Por qué existen.** Los tokens se publican como hex, así que `rgba(var(--cei-…), .55)` no es válido y copiar el valor era la única salida. Medido sobre los cuatro productos Gaia: **242 literales `rgba()`, 173 de ellos negro o blanco con alfa, y 60 valores de opacidad distintos** —con `0.3`, `0.30` y `.25` escritos de tres formas para el mismo número—. `rgba(0,0,0,0.6)` aparecía en los cuatro. El sistema hacía lo mismo: `.cei-modal__overlay` llevaba `rgba(15, 23, 42, 0.55)`, que es el token `slate` a mano.

Los peldaños salen de los picos reales de uso, y `scrim-strong` en claro reproduce exacto el velo histórico del modal.

**Si el velo lleva tinte de marca o de territorio, eso es del producto**, no del sistema — mismo criterio que retiró `gaia-amazonia`. Pero derívalo de un rol en vez de mezclarlo a mano, así sigue volteando:

```css
background: color-mix(in srgb, var(--cei-brand) 40%, transparent);
```

### Estados: el tono se lee por su rol

El tono crudo de un estado —`--cei-success`, `--cei-warning`…— sirve de **fondo, trazo o icono grande**. Como **texto** no llega: sobre su propio velo del 14 % daba entre **2,22 y 4,45:1 en claro**, y el verde de «completado» se quedaba en la mitad del mínimo. Para leerse, cada tono tiene su rol, que **voltea con el tema**:

| Rol | Claro | Oscuro | Sobre su velo |
| --- | --- | --- | --- |
| `--cei-fg-success` | `success-dark` (800) | `success-lighter` (300) | 6,73 · 8,19 |
| `--cei-fg-warning` | `warning-dark` (800) | `warning-lighter` (300) | 6,10 · 9,44 |
| `--cei-fg-error` | `error-dark` (800) | `error-lighter` (300) | 6,68 · 7,95 |
| `--cei-fg-info` | `info-dark` (800) | `info-lighter` (300) | 7,17 · 7,72 |
| `--cei-fg-accent` | `accent-dark` (800) | `accent-lighter` (300) | 6,42 · 8,94 |
| `--cei-fg-primary` | `primary-dark` | `primary-lighter` | 6,26 · 6,45 |
| `--cei-fg-neutral` | `text-body` | `text-muted-light` | 9,45 · 6,96 (sobre `--cei-bg-sunken`) |

```css
.mi-tabla__estado { color: var(--cei-fg-error); }           /* texto de «Fallido» */
.mi-tabla__estado svg { color: var(--cei-fg-success); }      /* icono de «Completado» */
```

En Tailwind son `text-fg-success`, `text-fg-error`… En MUI no hace falta escribirlos: `<Chip color="success">` ya los usa (ver [Badges](#superficies-badges-y-alertas)). **Para enlaces y acciones sigue siendo `--cei-brand`**: estos roles son para estado.

`npm run check:tokens` mide el contraste del badge de cada tono en claro y en oscuro, con los valores publicados, y falla por debajo de 4,5:1.

### Texto sobre imagen: `--cei-text-shadow-*`

El hermano del velo. Un velo oscurece **todo** el fondo; una sombra de texto separa **solo las letras**, y a veces quieres lo segundo para no apagar la fotografía.

| Rol | Para qué |
| --- | --- |
| `--cei-text-shadow-subtle` | Texto de interfaz sobre una superficie con ruido |
| `--cei-text-shadow-media` | Texto encima de fotografía o mapa, donde el fondo no se controla |

```css
.portada__titular { text-shadow: var(--cei-text-shadow-media); }
```

Los valores salen de lo que ya estaba a mano, y el reparto explica por qué hacían falta: **`0 1px 4px rgba(0,0,0,0.2)` era idéntico en Geovisor, Fichas y DMS**, el mismo valor inventado tres veces. Un resplandor de mucho difuminado sobre un hero sigue siendo composición del producto — constrúyelo con `color-mix` sobre un rol.

**Vidrio (superficies translúcidas) adaptable:** `--cei-bg-glass-soft` (55%) · `--cei-bg-glass` (72%) · `--cei-bg-glass-strong` (85%). Se tiñen del color de superficie del tema activo; también disponible como primitivo `.cei-glass`.

```css
.panel { background: var(--cei-bg-raised); color: var(--cei-fg); border: 1px solid var(--cei-line); }
.flotante { background: var(--cei-bg-glass); backdrop-filter: blur(12px); }
```

> Los tonos de **marca, acento y estado** (`--cei-primary`, `--cei-accent`, `--cei-success`…) se mantienen estables entre temas; solo voltean superficies, texto, bordes y elevación.

### En MUI (React)

El tema oscuro de MUI usa **la misma fuente de verdad**: la paleta de `AppTheme` referencia los roles (`background`, `text`, `divider` apuntan a `var(--cei-bg)`, `var(--cei-fg)`, `var(--cei-line)`…), con fallback al valor claro. No hay una paleta dark duplicada en JS. Para habilitarlo:

```tsx
import 'theme-ceicol/semantic.css'; // 1. carga los roles (claro + oscuro)
import { ThemeProvider, CssBaseline } from '@mui/material';
import { AppTheme } from 'theme-ceicol';

<ThemeProvider theme={AppTheme}>
  <CssBaseline /> {/* aplica background/text desde los roles */}
  <App />
</ThemeProvider>
```

```js
// 2. alternar tema (mismo atributo que el resto del sistema)
document.documentElement.setAttribute('data-theme', 'dark'); // o 'light'
```

Los componentes MUI que usan `background.*`, `text.*` y `divider` voltean solos al cambiar `data-theme`, porque leen las variables CSS vivas. Si **no** cargas `semantic.css`, el tema funciona igual en claro (usa los fallbacks). Nota: los overrides de componentes con color de superficie fijo pueden requerir referenciar roles para un dark 100% pulido.

## Uso sin MUI (CSS puro / Astro / Tailwind)

Los mismos tokens (misma fuente de verdad que el tema MUI) están disponibles fuera de React.

### CSS puro / Astro

Importa la hoja de custom properties y usa las variables `--cei-*`:

```css
@import 'theme-ceicol/tokens.css';

.boton {
  background: var(--cei-primary);
  color: var(--cei-text-white);
  padding: var(--cei-space-sm) var(--cei-space-md);
  border-radius: var(--cei-radius-md);
  font-family: var(--cei-font-body);
  transition: var(--cei-transition-fast);
}
.titulo { font-family: var(--cei-font-display); color: var(--cei-text-heading); }
```

Variables disponibles: colores (`--cei-primary`, `--cei-accent`, `--cei-tech`, `--cei-success`, `--cei-warning`, `--cei-error`, `--cei-info`, `--cei-contrast`, `--cei-text-*`, `--cei-background-*`, `--cei-border-*`), superficies dark (`--cei-surface-brand`, `--cei-surface-slate`, `--cei-surface-deep`), tamaños de fuente (`--cei-font-size-hero`, `-h1`…`-h3`, `-body`, `-body-lg`, `-small`, `-xs`, `-xxs`, `-xxxs`), espaciado (`--cei-space-xxs` 4 · `-xtight` 6 · `-xs` 8 · `-xsm` 12 · `-sm` 16 · `-md` 24 · `-lg` 40 · `-xl` 80 · `-xxl` 140), radios (`--cei-radius-xs` 4 · `-sm` 6 · `-md` 12 · `-lg` 18 · `-xl` 24 · `-xxl` 54 · `-round` · `-pill`), sombras (`--cei-shadow-*`, incluye `--cei-shadow-glow` y `--cei-shadow-glow-tech`), transiciones (`--cei-transition-*`) y fuentes (`--cei-font-*`). No olvides cargar las fuentes vía Google Fonts (ver arriba).

> Para soporte de **tema oscuro**, importa además `theme-ceicol/semantic.css` y consume los **roles** (`--cei-bg`, `--cei-fg`, `--cei-line`, `--cei-bg-glass*`…) en lugar de los tokens crudos. Ver la sección [Temas](#temas-claro--oscuro-capa-semántica).

### Tailwind

Usa el **preset generado** desde los tokens — sin mapear nada a mano:

```js
// tailwind.config.js
module.exports = {
  presets: [require('theme-ceicol/tailwind')],
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
};
```

Con eso tienes `bg-primary`, `text-fg`, `p-md`, `rounded-lg`, `shadow-premium`, etc. Los colores de marca/estado son concretos (soportan opacidad: `bg-primary/50`); los **roles** (`bg`, `bg-raised`, `fg`, `line`, `elevation-*`…) usan `var(--cei-*)` y voltean con el tema (requiere cargar `semantic.css` + `data-theme`).

Alternativa manual: `import { brandColors } from 'theme-ceicol/tokens'` y mapea tú mismo.

### Autocompletado de `--cei-*` en el editor

VS Code autocompleta variables CSS presentes en el workspace. Para que sugiera los `--cei-*` del paquete, usa una extensión de variables CSS (p. ej. *CSS Variable Autocomplete*) apuntándola a los archivos ya publicados:

```jsonc
// .vscode/settings.json del proyecto consumidor
"cssVariables.lookupFiles": [
  "node_modules/theme-ceicol/dist/tokens.css",
  "node_modules/theme-ceicol/dist/semantic.css"
]
```

Para Tailwind, la extensión oficial *Tailwind CSS IntelliSense* autocompleta las clases del preset automáticamente.

### Tokens en formato estándar (DTCG) — para herramientas y agentes

El paquete también expone los tokens en el formato **W3C Design Tokens (DTCG)** en `theme-ceicol/tokens.json`, generado desde la misma fuente. Es un artefacto estándar, ideal como **fuente de verdad para herramientas de diseño y agentes de IA**: primitivos con `$type`/`$value`, roles semánticos con alias (`{color.background.default}`) y el valor de tema oscuro en `$extensions`.

```js
import tokens from 'theme-ceicol/tokens.json' with { type: 'json' };
// tokens.color.primary.main.$value → "#007298"
// tokens.semantic.bg.$value → "{color.background.default}"  (dark en $extensions)
```

## Componentes CSS (`.cei-*`)

Primitivos de componentes para proyectos CSS puro / Astro, alimentados por los tokens. Los productos React+MUI usan las variantes/estilos equivalentes del tema; estas clases son el espejo para no-MUI.

```html
<!-- requiere tokens.css primero; semantic.css habilita temas claro/oscuro -->
<link rel="stylesheet" href="theme-ceicol/tokens.css" />
<link rel="stylesheet" href="theme-ceicol/semantic.css" />
<link rel="stylesheet" href="theme-ceicol/components.css" />
```

O en un `.css`/`.astro`:

```css
@import 'theme-ceicol/tokens.css';
@import 'theme-ceicol/semantic.css';
@import 'theme-ceicol/components.css';
```

### Botón y link

```html
<button class="cei-btn cei-btn--primary">Enviar</button>
<button class="cei-btn cei-btn--secondary">Cancelar</button>
<button class="cei-btn cei-btn--ghost">Terciario</button>
<button class="cei-btn cei-btn--destructive">Eliminar</button>
<button class="cei-btn cei-btn--primary cei-btn--large">CTA grande</button>
<button class="cei-icon-btn" aria-label="Buscar"><svg>…</svg></button>
<a class="cei-link" href="#">Ver más</a>
```

Variantes: `--primary`, `--secondary`, `--ghost`, `--destructive`; tamaños: `--large`, `--sm`. Deshabilitado, cualquiera baja a media opacidad; en React, `<Button variant="cei-*" disabled>` hace lo mismo.

`.cei-icon-btn` es neutro y toma la marca al pasar, como `<IconButton>` sin color. El icono que va en marca de reposo, como las acciones de una fila, es `.cei-icon-btn--outline` o `--glass`; en React, `className="cei-icon-outline"` o `"cei-icon-glass"`.

### Tipografía

```html
<h1 class="cei-h1">Título de pantalla</h1>
<h2 class="cei-h2">Título de sección</h2>
<p class="cei-body">Texto de cuerpo.</p>
<span class="cei-overline">Categoría</span>
```

Utilidades: `cei-h1`…`cei-h4`, `cei-body`, `cei-body-lg`, `cei-small`, `cei-overline`.

### Superficies, badges y alertas

```html
<div class="cei-card cei-card--hover">Contenido</div>

<!-- Superficie translúcida adaptable (claro/oscuro) -->
<div class="cei-glass">Panel flotante</div>

<span class="cei-badge">Nuevo</span>
<span class="cei-badge cei-badge--success">Activo</span>
<span class="cei-badge cei-badge--info"><svg aria-hidden="true">…</svg> En proceso</span>

<div class="cei-alert cei-alert--error">Algo salió mal.</div>
```

Badge: `--accent`, `--success`, `--warning`, `--error`, `--info`, `--neutral`. El fondo es el velo del 14 % del tono y el texto su rol `--cei-fg-<tono>` ([Estados](#estados-el-tono-se-lee-por-su-rol)); un icono dentro hereda el color del texto. Alert: `--success`, `--warning`, `--error`, `--info`. `cei-card` y `cei-glass` se adaptan al tema si `semantic.css` está cargado.

**En React, `<Chip>` es el badge**, con el mismo aspecto en las dos capas:

```tsx
<Chip label="Completado" color="success" icon={<CheckCircleOutlineIcon />} />  // = .cei-badge--success
<Chip label="Borrador" />                                                       // = .cei-badge--neutral
<Chip label="Pendiente" color="warning" variant="outlined" />                   // tono en texto y trazo, sin velo
```

Hasta la 0.38.0, `<Chip color="success">` era el chip relleno de MUI —verde `#10b981` con texto blanco, 2,54:1— y no el badge que esta misma documentación ponía a su lado.

### Formularios

```html
<label class="cei-field">
  <span class="cei-field__label">Correo</span>
  <input class="cei-input" type="email" placeholder="name@ceicol.com" />
  <span class="cei-field__help">No lo compartimos.</span>
</label>

<textarea class="cei-textarea"></textarea>
<select class="cei-select"><option>Opción</option></select>

<label class="cei-check"><input type="checkbox" /> Acepto</label>
<label class="cei-check"><input type="radio" name="g" /> Opción A</label>

<label class="cei-switch">
  <input type="checkbox" />
  <span class="cei-switch__track"></span>
</label>
```

Estado de error en input: `cei-input cei-input--error` + `cei-field__error`.

### Estados

```html
<div class="cei-skeleton cei-skeleton--text"></div>
<div class="cei-avatar">MR</div>
<div class="cei-empty">
  <div class="cei-empty__icon">◎</div>
  <div class="cei-empty__title">Sin resultados</div>
  <p class="cei-empty__text">Ajusta los filtros e intenta de nuevo.</p>
</div>
```

Avatar: `--sm`, `--lg`. Skeleton: `--text`, `--circle`.

### Feedback, navegación, colapsables y tabla

```html
<!-- Modal (apertura/cierre por JS del consumidor) -->
<div class="cei-modal__overlay">
  <div class="cei-modal">
    <h3 class="cei-modal__title">Confirmar</h3>
    <div class="cei-modal__body">¿Continuar?</div>
    <div class="cei-modal__actions">
      <button class="cei-btn cei-btn--ghost">Cancelar</button>
      <button class="cei-btn cei-btn--primary">Aceptar</button>
    </div>
  </div>
</div>

<div class="cei-toast-container">
  <div class="cei-toast cei-toast--success">Guardado</div>
</div>

<div class="cei-tabs">
  <button class="cei-tab cei-tab--active">Uno</button>
  <button class="cei-tab">Dos</button>
</div>

<nav class="cei-breadcrumb">
  <a href="#">Inicio</a><span class="cei-breadcrumb__sep">/</span>
  <span class="cei-breadcrumb__current">Actual</span>
</nav>

<div class="cei-pagination">
  <button class="cei-page cei-page--active">1</button>
  <button class="cei-page">2</button>
</div>

<div class="cei-accordion">
  <button class="cei-accordion__header">Pregunta</button>
  <div class="cei-accordion__panel">Respuesta.</div>
</div>

<div class="cei-stepper">
  <span class="cei-step cei-step--done"><span class="cei-step__num">✓</span> Cargar</span>
  <span class="cei-step__line"></span>
  <span class="cei-step cei-step--active"><span class="cei-step__num">2</span> Validar</span>
  <span class="cei-step__line"></span>
  <span class="cei-step"><span class="cei-step__num">3</span> Publicar</span>
</div>

<table class="cei-table">
  <thead><tr><th>Nombre</th><th>Estado</th></tr></thead>
  <tbody><tr><td>Item</td><td>Activo</td></tr></tbody>
</table>
```

Tabla: la cabecera va sobre `--cei-bg-table-head`, con un borde de 1 px `--cei-line`, y la cabecera de `<TableCell>` pinta lo mismo; si una librería pinta su propia cabecera, se le da ese rol. Toast: `--success`, `--warning`, `--error`, `--info`. Tabs/paginación: estado activo con `--active`. Stepper: `--active`, `--done` y `--error`; el tramo que sigue a un paso hecho va en marca, y en React `<Stepper>` pinta lo mismo.

## Ilustraciones de estado

Escenas para los estados de una pantalla: un proceso, los datos que faltan y el acceso. Todas comparten un lienzo de 320 × 240 y un elenco cartográfico: la plancha en cuadrantes con curvas de nivel, el servidor con sus pilotos, el canal de datos y un sello que concluye. Entre una y otra nada cambia de sitio; cambia lo que le pasa a cada pieza. Los colores salen de los roles, así que cambian solas con `data-theme`, y con «reducir movimiento» quedan en su estado final.

### En React

```tsx
import 'theme-ceicol/illustrations.css'; // aparte, como components.css; requiere semantic.css
import { AppIllustration } from 'theme-ceicol/illustrations';

<AppIllustration name="search-empty" />
<AppIllustration name="ok" size="small" title="Validación sin errores" />
```

- `name`: la escena (tabla de abajo). `ILLUSTRATION_NAMES` las trae en orden.
- `size`: `large` (por defecto, hasta 264 px de alto) para una página o un estado vacío; `small` (132 px) para un diálogo o una tarjeta.
- `title`: el nombre accesible. Hay uno genérico por escena; cada pantalla pasa el suyo.
- Cada escena carga aparte, cuando se pide, y si su trozo falla la página sigue sin ella.

| `name` | El estado | Lo que cuenta |
|---|---|---|
| `processing` | Procesando | El archivo baja al servidor, salen paquetes y la plancha se procesa por cuadrantes. Es la única que no se detiene. |
| `ok` | Listo | La plancha pasa a procesada en ola y el visto se dibuja. |
| `troubleshooting` | Error en el proceso | Tres cuadrantes pasan y el cuarto no encaja; el servidor en rojo. |
| `no-data` | Sin datos | Todo funciona, pero la plancha llega con la trama de «sin dato». |
| `search-empty` | Sin resultados | Hay datos, y la lupa no encuentra ninguno que coincida. |
| `load-error` | No se pudo cargar | El canal se corta y quedan las huellas de la plancha que no llegó. |
| `not-found` | No existe | El sistema funciona, pero la página pedida es una hoja discontinua. |
| `forbidden` | Sin permiso | El canal intenta entregar y los paquetes rebotan en el lindero de una zona restringida, que se enciende con el golpe; la plancha queda sin procesar y el sello de prohibido niega. |
| `restricted` | Restringido | Los datos llegan y se ven, el lindero los cerca y el candado se cierra: se consulta, no se edita. |
| `session-closed` | Sesión cerrada | El sello cae sobre la plancha y con el golpe la hunde; el canal sale del puerto y se va, y queda la huella vacía. El servidor sigue en verde. |

### En CSS / Astro y Tailwind

Cada escena se publica también como SVG, en `theme-ceicol/illustrations/<nombre>.svg`, pintado con el mismo componente que usa React. Se pega **en línea**, no con `<img>`: lo pinta `illustrations.css`, y una imagen externa no hereda el CSS de la página. El SVG es decorativo (`aria-hidden`), así que el nombre accesible lo pone quien lo envuelve.

```astro
---
import 'theme-ceicol/illustrations.css';
import sinResultados from 'theme-ceicol/illustrations/search-empty.svg?raw';
---
<div role="img" aria-label="Sin resultados de búsqueda" style="max-width: 384px">
  <Fragment set:html={sinResultados} />
</div>
```

En HTML o con Tailwind, el contenido del archivo va tal cual dentro del contenedor, y el tamaño lo pone el contenedor (`max-w-sm`, por ejemplo): el SVG ocupa su ancho y guarda la proporción de 4:3.

Las tres del acceso van en ámbar, el color de estado de «atención o precaución»: el acceso no es un error del sistema ni un éxito. El sello de las tres usa la geometría de los Material Symbols `block`, `lock` y `login`. En la de sesión cerrada el sello llega primero, porque es la causa; en las demás, al final, porque concluye.

## Marca

Los logos de CEICOL se importan del theme, no se copian: así todos los productos llevan los mismos archivos, atados a una versión. Son seis SVG en `theme-ceicol/marca/`:

| Archivo | Cuándo |
|---|---|
| `ceicol-logo-color.svg` | Logo principal, sobre fondos claros. |
| `ceicol-logo-blanco.svg` | Sobre fondos oscuros o fotografía. |
| `ceicol-logo-tinta.svg` | A una tinta (`#0F172A`): impresión y escala de grises. |
| `ceicol-isotipo-color.svg` | Avatares, favicons y espacios reducidos. |
| `ceicol-isotipo-blanco.svg` | El isotipo sobre fondos oscuros. |
| `ceicol-isotipo-tinta.svg` | El isotipo a una tinta. |

```tsx
// Vite y Astro devuelven la URL del archivo
import logo from 'theme-ceicol/marca/ceicol-logo-color.svg';

<img src={logo} alt="CEICOL" width={160} />
```

Sin npm, desde la etiqueta publicada, fijada como cualquier dependencia (la versión es la que use el producto):

```html
<img src="https://cdn.jsdelivr.net/gh/ceicol/theme-ceicol@v0.40.0/dist/marca/ceicol-logo-color.svg" alt="CEICOL" width="160" />
```

- **Área de respeto:** la mitad de la altura del isotipo, en los cuatro costados.
- **Tamaño mínimo:** 120 px de ancho en pantalla. Por debajo se usa el isotipo.
- **Sobre fotografía** va el blanco, con un degradado oscuro que garantice el contraste.
- **No se toca:** no se deforma, no se recolorea, no lleva sombras ni contornos, y no se rehace con otra tipografía.

Están dibujados en vector limpio, en `src/marca/`:
- **el isotipo es geometría exacta:** el recuadro con esquinas de radio 12,75, los cuatro cuadrantes, la costura y la C, un anillo abierto 90° con los extremos redondeados;
- **la palabra y el lema** se vectorizaron de nuevo a partir del calco de un mapa de bits que circulaba, sin sus escalones ni las rendijas que abría dentro de «eicol».

Se separan de aquel calco como mucho 0,69 unidades del lienzo: 0,14 px con el logo a 160 px de ancho. El build los optimiza con svgo y los publica en `dist/marca/`: 0,7 KB el isotipo y 15,9 KB el logo. `npm run check:marca` falla si alguno pasa de 20 KB, si pierde el `role="img"` o su nombre, o si, pintado a cuatro anchos, se ve distinto de su fuente en más del 0,05 % de la tinta.

## Publicar una versión

```bash
npm run release            # patch
npm run release -- minor   # o major
```

El script sube la versión en `package.json`, actualiza el comando de instalación de este README, compila y publica un tag `vX.Y.Z` con el `dist` incluido, dejando `main` sin artefactos de build.

Antes de publicar, mueve los cambios de `[Unreleased]` a la nueva versión en el [CHANGELOG](./CHANGELOG.md).

## Gobernanza

- **[CHANGELOG.md](./CHANGELOG.md)** — qué cambió en cada versión.
- **[CONTRIBUTING.md](./CONTRIBUTING.md)** — cómo contribuir, "Definition of Done", Conventional Commits, política de versionado (SemVer) y de deprecación.
- Cambios en `src/tokens/`, `src/theme.ts` y `src/semantic.css` requieren revisión de un CODEOWNER.

## Solución de problemas

**Los cambios no se reflejan tras actualizar:** verifica que el tag en el comando de instalación apunte a la versión deseada y limpia la caché de dependencias Git del proyecto consumidor (borra `node_modules` y el lockfile, reinstala).

**El tema se ve sin las fuentes correctas:** confirma que el bloque de Google Fonts está en el `<head>`.
