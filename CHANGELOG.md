# Changelog

Todos los cambios notables de `theme-ceicol` se documentan aquí.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/)
y el versionado sigue [SemVer](https://semver.org/lang/es/).
Ver la política de versionado y deprecación en [CONTRIBUTING.md](./CONTRIBUTING.md).

## [Unreleased]

## [0.41.1]

### Fixed

- **El fondo de cabecera de tabla, solo en la cabecera.** En 0.41.0, `.cei-table th` lo pintaba también en las celdas `<th scope="row">` del cuerpo, que encabezan su fila: la primera columna de una tabla así salía con el fondo de la cabecera. Pasa a `.cei-table thead th`; la cabecera de `MuiTableCell` ya lo hacía bien, porque una celda de fila en el cuerpo lleva la variante de cuerpo.

## [0.41.0]

### Added

- **`--cei-bg-table-head`: el fondo de la cabecera de tabla.** Un 5 % de `--cei-fg` sobre `--cei-bg-raised`, la superficie de la tabla. Sale de dos roles, así que voltea con el tema y casa con la tarjeta en los dos: en claro vale `#f5f6f6` y en oscuro `#16303a`. El texto de la cabecera (`--cei-fg-strong`) da 16,49:1 y 13,83:1, y sus iconos (`--cei-fg-muted`), 4,40:1 y 5,40:1.

### Changed

- **La cabecera de tabla lleva ese fondo y un borde de 1 px `--cei-line`**, en `.cei-table th` y en la cabecera de `MuiTableCell`. Antes no tenía fondo y su borde era de 2 px `--cei-line-strong`, que con fondo la recarga. Quien pintaba la cabecera por su cuenta puede quitar ese estilo y usar el rol.

## [0.40.1]

### Fixed

- **En oscuro, ninguna superficie de MUI se aclara.** MUI pintaba cada `Paper` con elevación con un degradado blanco que crecía con ella: del 5 % en una tarjeta al 14,5 % en un cajón y al 16,5 % en un diálogo, sobre el `--cei-bg-raised` que pide el sistema. El tema fija los 25 velos del esquema oscuro en `none` (también en `GaiaCompatTheme`), y la superficie queda en su token.
- **Las sombras de MUI voltean con el tema.** Eran las de claro (`0 1px 3px rgba(15, 23, 42, 0.05)` y sus hermanas), y en oscuro no se veían. Cada elevación de MUI va ahora al rol de elevación que le toca por su función, con el valor de claro como respaldo: de 1 a 3, `--cei-elevation-1` (reposo); de 4 a 12, `--cei-elevation-2` (flotante); de 13 a 24, `--cei-elevation-3` (overlay). En claro, las elevaciones 1, 4 y 8 quedan igual; las que no tenían sombra la ganan, y los cajones y los diálogos pasan de `premium` a la de overlay.
- **El papel del diálogo usa el rol de overlay**, y los once estilos de componentes que usaban la sombra cruda `sm` (las etiquetas de los botones de icono, los estados de hover, el pulgar del interruptor) usan `--cei-elevation-1`, que en claro vale lo mismo.
- `shadows` sigue exportando las sombras crudas con los mismos valores. Una prueba fija los velos, el reparto por roles y que ningún componente use la cruda fuera de su rol.

## [0.40.0]

### Added

- **Ilustraciones de estado: `theme-ceicol/illustrations` y `theme-ceicol/illustrations.css`.** `<AppIllustration name size title />` pinta siete escenas: `processing`, `ok`, `troubleshooting`, `no-data`, `search-empty`, `load-error` y `not-found`. Comparten lienzo y elenco, los colores salen de los roles y el movimiento se detiene, salvo «Procesando»; con «reducir movimiento», cada una queda en su estado final. Cada escena carga aparte, y si su trozo falla la página sigue sin ella. El CSS se importa aparte, como `components.css`, y el tema no carga nada de esto si no se pide. Ver «Ilustraciones de estado» en el README.
- **Las tres del acceso: `forbidden`, `restricted` y `session-closed`.** Van en ámbar, el color de estado de «atención o precaución», con un sello ámbar (`--cei-fg-warning`) en el mismo sitio que los otros y los símbolos de Material `block`, `lock` y `login`. El movimiento cuenta la causa: en «sin permiso» los paquetes rebotan en el lindero de una zona restringida; en «restringido» los datos llegan y el candado se cierra; en «sesión cerrada» el sello cae, hunde la plancha y el canal sale del puerto. Piezas nuevas: el lindero (`<Plancha marked />`), el canal desconectado (`<Channel unplugged was />`), el puerto (`<Server port />`) y los paquetes que rebotan. El sello separa el color (`kind`, ahora con `wa`) del símbolo (`symbol`); sin `symbol`, cada color lleva el de siempre. El contrato mide también el sello ámbar y el lindero: este da 3,84:1 como mínimo sobre la plancha.
- **El SVG de cada ilustración, para CSS / Astro y Tailwind: `theme-ceicol/illustrations/<nombre>.svg`.** El build lo pinta con el mismo `<AppIllustration>` de React, así que no puede divergir, y el contrato comprueba que están las diez. Se pega en línea, con `illustrations.css`: es la paridad entre stacks que pide el sistema.
- **La marca: `theme-ceicol/marca/*`.** Los seis logos de CEICOL (logo e isotipo; a color, blanco y tinta), dibujados de nuevo en vector limpio, se importan del theme en vez de copiarse en cada producto. El isotipo es geometría exacta (el recuadro, los cuadrantes, la costura y la C) y pesa 0,7 KB, frente a los 38–50 KB del calco que circulaba; el logo pesa 15,9 KB, frente a 149–179. Se separan de aquel calco como mucho 0,69 unidades del lienzo, y dejan fuera trece rendijas que el calco abría dentro de «eicol». `npm run check:marca` entra en `npm run ci`, en el flujo de GitHub y en el release: un tope de 20 KB por archivo, el `role="img"` y su nombre, y que svgo no cambie el dibujo a cuatro anchos. Ver «Marca» en el README.
- **Pruebas en el CI y en el release.** `npm run test` corre Vitest con jsdom y Testing Library, y entra en `npm run ci`, en el flujo de GitHub y en las puertas de `npm run release`. Las primeras son las de las piezas de las ilustraciones de estado: el lienzo, la plancha, el servidor, el canal, los paquetes y el sello, y que toda clase que pintan tenga su regla en el CSS.
- **El contrato mide los sellos de las ilustraciones.** `npm run check:tokens` resuelve los colores de `illustrations.css` con los roles de cada tema, también los que son un `color-mix` de dos roles, y exige 4,5:1 al símbolo sobre su sello, y 3:1 al sello sobre la página y al lindero sobre la plancha, en claro y en oscuro.

## [0.39.1]

### Fixed

- **El número del stepper se lee.** Era blanco sobre el relleno del paso, y en MUI el activo iba sobre `--cei-brand`, que en oscuro aclara. El pendiente llevaba `--cei-fg-muted` sobre el fondo hundido, el mismo par que el badge neutro de la 0.39.0. Ahora el pendiente lleva `--cei-fg-neutral`, completado y error se rellenan con su rol de texto de estado (`--cei-fg-success`, `--cei-fg-error`), y el número toma la superficie, igual que el recorte del check y del «!» de MUI. Relación de contraste del número, o del recorte, sobre su círculo:

  ```
                            antes                        ahora
                            claro         oscuro         claro         oscuro
  pendiente                 4,34          6,96           9,45          6,96
  activo                    5,44          2,16           5,44          7,36
  completado  (MUI · CSS)   2,42 · 2,54   7,95 · 2,54    7,34 · 7,68   13,23 · 10,44
  con error   (MUI · CSS)   4,62 · 4,83   4,18 · 4,83    7,94 · 8,31   10,63 · 8,38
  ```

  El círculo pendiente de MUI no tenía el borde `--cei-line-strong` que el CSS sí trae, y contra la página no se veía (1,05:1); ahora lo lleva. La etiqueta de un paso con error se pinta en `--cei-fg-error`, en MUI iba en marca. En el CSS, la etiqueta activa va en marca a 700 y la del paso hecho en `--cei-fg`, y el tramo que sigue a un paso hecho va en marca, como hacía ya `<Stepper>`. `npm run check:tokens` mide ahora estos pares en los dos temas.
- **Un botón `cei-*` deshabilitado es el mismo botón a media opacidad**, como `.cei-btn:disabled`. MUI solo repinta el deshabilitado de sus propias variantes: en las `cei-*` dejaba el fondo y apagaba el texto a gris translúcido, y un `<Button variant="cei-destructive" disabled>` salía rojo sobre rojo.
- **`<IconButton>` y `.cei-icon-btn` dicen lo mismo: neutros, `--cei-fg-muted`, y en marca al pasar.** La documentación y el CSS decían marca por defecto, y MUI pintaba `action.active`, un negro al 54 % en claro y blanco en oscuro. En oscuro, un `<IconButton>` sin color pasa de blanco a `--cei-fg-muted` (7,87:1 sobre la página). El icono que va en marca de reposo es `cei-icon-outline` o `cei-icon-glass`, que no cambian.

## [0.39.0]

### Added

- **Roles de texto de estado: `--cei-fg-success`, `-warning`, `-error`, `-info`, `-accent`, `-primary` y `-neutral`.** Son el tono cuando tiene que leerse —texto, icono o trazo de estado— y voltean con el tema: el paso 800 de su familia en claro y el 300 en oscuro; la marca usa `primary-dark` y `primary-lighter`, y el neutro el texto de cuerpo en claro y el secundario en oscuro. En Tailwind, `text-fg-success` y los demás.
- **Tokens `dark` y `lighter` para `success`, `warning`, `error`, `info` y `accent`** (`--cei-success-dark`, `--cei-success-lighter`…), de donde salen esos roles. `palette.<tono>.dark` de MUI deja de calcularlo MUI y pasa a ser el token.
- **`.cei-badge--info`**, para «en proceso». El badge tiene ahora siete tonos, los mismos que `<Chip color>`.
- **`npm run check:tokens` mide el contraste del badge** de cada tono, en claro y en oscuro, con el velo del 14 % y el del hover del Chip clicable. Falla por debajo de 4,5:1.

### Fixed

- **El texto del badge se lee.** Pintaba el tono crudo sobre su propio velo del 14 %, y ninguno llegaba a 4,5:1 en claro:

  ```
                    antes (tono crudo)        ahora (rol)
                    claro    oscuro           claro    oscuro
  success           2,22     4,92             6,73     8,19
  warning           2,75     4,27             6,10     9,44
  accent            3,17     3,53             6,42     8,94
  error             3,89     3,12             6,68     7,95
  info              4,24     2,69             7,17     7,72
  primary (base)    4,45     6,45             6,26     6,45
  neutral           4,34     6,96             9,45     6,96
  ```

  El verde, el tono de «completado», se quedaba en la mitad del mínimo. Los productos lo copiaban tal cual o inventaban otro chip con tonos elegidos a mano. El neutro pasa de `--cei-fg-muted` a `--cei-fg-neutral`: en oscuro sigue siendo el secundario, que ya pasaba, y el badge no se vuelve el más llamativo de la fila.
- **`<Chip color>` es el badge.** El theme solo le ponía el radio, así que `<Chip color="success">` era el chip relleno de MUI —verde `#10b981` con texto blanco, 2,54:1— y no el `.cei-badge--success` que la documentación mostraba como su equivalente. Ahora cada color pinta el velo del tono y el texto por su rol, el hover del chip clicable sube el velo al 22 %, `variant="outlined"` lleva el tono en el texto y en el trazo, y `<Chip>` sin color es el badge neutro. Un icono dentro hereda el color del texto. **Ningún producto cambia una línea de código**: cambia lo que ya pintaba.

## [0.38.0]

### Fixed

- **`typography.body2` deja de repartir la decisión de autor a diez componentes de MUI.** El slot pasa de **18 px a 14**, y los 18 px de «lectura destacada» se publican en `components.MuiTypography.styleOverrides.body2`. **`variant="body2"` sigue midiendo 18: ningún producto cambia una línea de código.**

  `theme.typography` son dos cosas fundidas en un objeto: un **vocabulario** de autor —lo que se escribe en `variant=`— y un **contrato** que los componentes de MUI leen por dentro para vestir su propio texto. Medido sobre el paquete instalado, se parten limpiamente:

  ```
  0 consumidores — vocabulario puro
     h1  h2  h3  h4  h5  overline  subtitle1  subtitle2

  24 consumidores — contrato
     body2   10   Alert MenuItem PaginationItem Slider SnackbarContent
                  StepLabel Table TableCell TablePagination ListItemText
     body1    7   caption 2   button 4   h6 1
  ```

  `TableCell.js` reparte `...theme.typography.body2` en **cada celda de cada tabla**. Con el slot en 18 px, un producto renderizaba todas sus tablas un **29 % más grandes** sin un solo tamaño escrito en su código —y por eso ninguna compuerta lo veía—. `ListItemText` salía **invertido**: `primary` con `body1` a 16 px y `secondary` con `body2` a 18, el texto secundario más grande que el principal.

  Verificado renderizando con el paquete construido:

  ```
  <Typography variant="body2">   18 px   ← igual que antes
  <TableCell>                    14 px
  <Alert> <PaginationItem>       14 px
  <ListItemText>                 primary 16 · secondary 14
  ```

- **`MuiListItemText` pasa su texto secundario por `caption`.** Es el único de los diez que pide la variante por su nombre en vez de leer el slot, así que recibiría la puerta de autor. Su texto secundario es texto de apoyo, que en el vocabulario de CEICOL es `caption`.

### Added

- **`check:mui-parity` comprueba también la tipografía.** Antes solo miraba el color, y por eso esto pudo existir sin que nada protestara. Ahora enumera, desde el `@mui/material` instalado, qué slots leen los componentes, y **falla** si el theme mueve uno sin separar las dos puertas o sin declararlo aceptado con su motivo. La lista de consumidores sale del paquete, no de una constante escrita a mano que envejece en la siguiente versión de MUI.

  Quedan cuatro aceptados y escritos en el script: `h6` (lo lee solo `DialogTitle`, que fija su propio tamaño aquí mismo), `body1` (solo interlineado), `caption` (12 → 14 px: 12 no es legible para un texto de ayuda) y `button` (solo peso e interlineado).

### Migración

Ninguna en código. **Pero hay efecto visible**: en cualquier producto que actualice, las tablas, alertas, menús, paginación y el texto secundario de las listas pasan de 18 px a 14 — que es el tamaño para el que MUI maquetó esos componentes. Cada producto necesita su ronda visual al subir.

La única forma que no distingue las dos puertas es `sx={{ typography: 'body2' }}`, que lee el slot y recibe 14. Uso medido en los cinco productos de CEICOL: **6** —2 en Gaia DMS, 4 en Gaia StoryMap, 0 en el resto—. Para lectura destacada, `variant="body2"`.


## [0.37.0]

### Added
- **`h5` y `h6`: la rampa pasa de cuatro niveles a seis.** No se deduce de ningún producto, se deduce de la propia escala. La razón entre escalones consecutivos —que es como se juzga una rampa tipográfica— era regular en **1.24** y saltaba a **1.63** justo entre `h3` y `h4`; y `h4` medía **exactamente lo mismo** que `body2` (18 px), así que el encabezado más pequeño y el cuerpo grande solo se distinguían por familia y peso.

  ```
              @375    @1440
    h1 / h2    1.25     1.89
    h2 / h3    1.23     1.27
    h3 / h4    1.63  ←  1.67  ←
    h4 / body2 0.89     1.00  ←
  ```

  La media geométrica entre `h3` y `h4` cae en 20 px a 375 y 23 a 1440, que es `fluid(24, 20)`. Ahí va `h4`, y **el `h4` anterior pasa a ser `h5`**: ningún tamaño desaparece de la rampa, se le pone el nombre que le corresponde por posición. `h6` entra fijo en 16 px, porque por debajo de eso un encabezado en display deja de leerse como encabezado.

  Dos productos señalaron el mismo hueco por caminos opuestos: Gaia escribía 24 px a mano con `h3xlSemibold` de la capa compat, y un producto que aún no consume el tema usa `h5` **33 veces** porque cuatro niveles no le alcanzan.

  Con tokens CSS en paridad —`--cei-font-size-h5`, `--cei-font-size-h6`— y `h4` movido también ahí, de modo que las tres capas coinciden en estos tres escalones.

### Removed
- **`subtitle1` y `subtitle2` salen de `variant=`.** Nunca fueron variantes de CEICOL: son slots que MUI declara y que este theme no definía, así que devolvían los valores de Material Design **en la tipografía de cuerpo**. `subtitle1` es Inter 400 a 16 px, casi idéntico a `body1` salvo el interlineado; `subtitle2` es Inter 500 a 14 px, que es `caption` con peso. Publicar dos nombres para lo que ya existe es exactamente lo que produjo las 27 variantes compat.

  Migración: **`subtitle1` → `body1`** y **`subtitle2` → `caption`**. Uso medido: 2 en Fichas y 3 en DMS.

  `false` en el augment los saca de la unión de `variant=` y TypeScript los rechaza ahí. **No basta**: en `sx={{ typography: 'subtitle1' }}` no avisa nada y en ejecución MUI cae en `variantMapping || 'span'`, que pinta texto sin estilo y sin error. Para esas formas están las reglas de `no-restricted-syntax` del README.

### Changed
- **BREAKING · `h4` pasa de `fluid(18, 16)` a `fluid(24, 20)`** y crece de 18 a 24 px a 1440. Son **124 usos medidos** en los cuatro productos Gaia —16 en StoryMap más 18 dentro de `CardTitle`/`ItemLabel`, 26 en geo-visor, 24 en Fichas y 40 en DMS—, y cada producto necesita su ronda visual con la compuerta del censo de texto a tres anchos.

  Quien quiera el tamaño anterior sin mover nada: **`variant="h5"` es el mismo valor exacto.**

- **La nota de `0.35.0` que anunciaba desactivar `h5` y `h6` en `1.0` queda retirada.** Contradecía la propuesta del major, que pedía publicarlos con el hueco de la rampa ya medido. Se mantiene la deprecación de `subtitle1` y `subtitle2`, que sí se retiran, y en esta versión ya salen de `variant=`.

  El riesgo de dejarla publicada no era teórico: un producto que la leyera migraría sus 33 usos de `h5` hacia `h4` para que el major obligara a devolverlos.

### Nota sobre las dos escalas que se llaman igual
- `h4`, `h5` y `h6` quedan alineados entre la capa de tokens y la de variantes. **`h1`, `h2` y `h3` no lo están, y viene de antes**: `--cei-font-size-h3` vale `clamp(1.25rem, 2.5vw, 1.5rem)` = 20–24 px mientras `variant="h3"` vale `fluid(30, 26)` = 26–30 px. Hasta 6 px de diferencia bajo el mismo nombre, y ya costó una tabla de canje escrita con los valores equivocados. Unificarlos mueve `--cei-font-size-h1` de 38 a 72 px para quien escriba CSS a mano: es otro cambio, con su propio alcance, y queda anotado sin hacerse aquí.

## [0.36.0]

### Added
- **Escalera de velos como rol semántico**: `--cei-scrim-soft`, `--cei-scrim`, `--cei-scrim-strong` y `--cei-scrim-heavy`, construidos con `color-mix` sobre `surface-slate` (claro) y `surface-deep` (oscuro), así que **voltean con el tema**. Con paridad automática en CSS, DTCG y Tailwind (`bg-scrim-*`), porque los generadores recorren `semanticRoles`.

  Faltaban, y el hueco no era cosmético: los tokens se publican como hex, así que `rgba(var(--cei-…), .55)` no es válido y copiar el valor era la única salida. Medido sobre los cuatro productos Gaia: **242 literales `rgba()`**, de los cuales **173 son negro o blanco con alfa** —cero identidad de producto— repartidos en **60 valores de opacidad distintos**, con `0.3`, `0.30` y `.25` escritos de tres formas para el mismo número. `rgba(0,0,0,0.6)` aparecía en los **cuatro** productos, y `rgba(0,0,0,0.35)`, `rgba(255,255,255,0.2)` y `rgba(0,0,0,0.1)` en tres. Nadie estaba trabajando sobre una escala porque no había ninguna.

  Los cuatro peldaños salen de los picos reales de uso (sobre negro ~0.2, ~0.35 y ~0.6; sobre blanco ~0.1 y ~0.18), no de una preferencia. La técnica ya estaba en el repositorio —`color-mix` en cinco variantes de alerta— y nunca se había aplicado aquí.

  Los velos con tinte de marca o de territorio siguen siendo del producto, mismo criterio que retiró `gaia-amazonia`; lo que cambia es que se derivan de un rol con `color-mix` en vez de mezclarse a mano, para que volteen.

- **Sombra de texto como rol**: `--cei-text-shadow-subtle` y `--cei-text-shadow-media`, para que un titular se lea encima de una fotografía o un mapa. El hermano del velo y el mismo hueco: el sistema publicaba `shadows` para caja y **nada para texto**.

  Los valores salen de lo que ya había escrito a mano, y el reparto lo dice todo: **`0 1px 4px rgba(0,0,0,0.2)` es idéntico en Geovisor, Fichas y DMS**, cuatro veces — el mismo valor inventado tres veces por separado. StoryMap usa los suyos más fuertes (0.7 / 0.6 / 0.6 / 0.45) porque su texto va sobre fotografía a sangre. De ahí los dos peldaños: `subtle` separa texto de interfaz de una superficie con ruido, `media` es para cuando el fondo no se controla.

  Un resplandor de mucho difuminado sobre un hero —StoryMap tiene uno de 24 px— sigue siendo composición del producto; lo que cambia es que se construye con `color-mix` sobre un rol y no con un literal.

### Fixed
- **`gen-tailwind.mjs` publicaba como color cualquier rol que no empezara por `elevation`.** El filtro daba por hecho que todo lo demás era color, así que un rol cuyo valor es una sombra habría salido en la paleta y Tailwind habría generado `bg-text-shadow-media`: una utilidad sin sentido con un valor que no es un color. Ahora el filtro **enumera lo que no es color** y las sombras de texto van a su propia clave `textShadow`. Se encontró al añadir el primer rol no cromático que no era elevación; con dos familias no se notaba.

### Changed
- **`.cei-modal__overlay` consume `--cei-scrim-strong`** en vez de `rgba(15, 23, 42, 0.55)`, que era el token `slate` escrito a mano. **En claro el valor es idéntico y no se mueve un píxel.** En oscuro **sí cambia**: antes el velo del modal era el mismo en ambos temas y ahora voltea a `surface-deep` al 68 %. Es el comportamiento correcto —un velo pensado contra un fondo claro se queda corto cuando la interfaz que lo rodea ya es oscura— pero es un cambio visible y hay que mirarlo con ojos. La proporción en oscuro está **elegida, no medida**.

### Deprecated
- **`fontSize.xxxs` se retira en `1.0`.** Vale `0.55rem` = **8,8 px**, y el comentario en la fuente decía «~9px»: ese redondeo es parte de por qué nadie lo objetó. No es un tamaño legible ni siquiera para una etiqueta corta. `xxs` (`0.65rem` = 10,4 px) pasa a ser el **mínimo absoluto** del sistema, reservado a microetiqueta —una o dos palabras, mayúsculas, con `letter-spacing`—; el suelo del texto corrido es `xs` (12 px). Migración: `xxxs` → `xxs`. **Consumidores conocidos: 0** — los 7 usos de `Gaia_StoryMap` ya están migrados y los otros tres productos nunca lo usaron, así que el borrado en `1.0` no rompe a nadie.

  Cómo se colaba: el espécimen de la escala en la documentación pintaba **todos** los pasos con la misma frase de doce palabras, `xxxs` incluido. Un tamaño que el sistema enseña con una frase es un tamaño de texto, diga lo que diga la columna «uso». Un producto lo aplicó a 366 elementos y ninguna comprobación protestó, porque el verificador confirma que el valor **salga de la escala**, no que la escala tenga sentido. Publicar un tamaño es autorizarlo. El espécimen ya está corregido en la doc: `xxs` se muestra con una etiqueta corta en mayúsculas, no con la frase.

## [0.35.0]

### Added
- **`MuiDialogTitle`, espejo de `.cei-modal__title`.** Un `<DialogTitle>` en React caía en el `h6` por defecto de MUI —Inter 500 a 20 px—: un encabezado en la tipografía de cuerpo y fuera de la escala. Ahora usa display, peso 700 y `fontSizes.h3` (20–24 px), el mismo escalón que ya consumen `.cei-modal__title` y `.cei-empty__title`. La clase CSS existía desde el principio y el espejo en MUI faltaba, que es exactamente lo que el Definition of Done llama un componente sin terminar.

### Deprecated
- **`h5`, `h6`, `subtitle1` y `subtitle2` se desactivarán en `1.0`.** La escala de CEICOL son **cuatro niveles de encabezado**, como declara la propia fuente de `tokens/typography.ts`. Esos cuatro slots los declara MUI, CEICOL no los define, y hoy devuelven los valores de Material Design **en la tipografía de cuerpo**. En `1.0` pasarán a `false` en el augment de tipos, de modo que TypeScript los rechace. Uso actual conocido: 5 en productos Gaia y 33 en un producto que aún no consume el tema. Migración: `h5`/`h6` → `h4`; `subtitle1` → `body1` (hoy es casi idéntico: Inter 400 a 16 px, solo cambia el interlineado); `subtitle2` → `caption`. Si un producto repite el mismo estilo muchas veces, eso es un componente suyo, no un estilo del sistema.

### Fixed
- **`release.sh` vuelve a actualizar los enlaces de comparación del CHANGELOG.** El paso 1.5 tomaba el tag anterior con `git describe --tags`, y eso **nunca pudo funcionar aquí**: el paso 4 crea el tag sobre el commit `build:` y el paso 5 hace `git reset --mixed HEAD~1`, así que todo tag queda un commit **por delante** de `main`, y `git describe` solo ve tags alcanzables *desde* HEAD. Devolvía vacío en cada publicación y el bloque se saltaba **en silencio**, porque el `|| echo ''` se comía el error. Ocho releases con el enlace `[Unreleased]` clavado en `v0.27.0` mientras la versión iba por 0.34.1. Ahora usa `git tag --list 'v*' --sort=-v:refname | head -1` —en ese punto el tag nuevo aún no existe, así que el más alto es el anterior— y avisa si no hay ninguno, que solo es normal en la primera publicación del paquete.
- **Los 13 enlaces de versión que se perdieron mientras tanto**, reconstruidos desde los tags reales: de `0.28.0` a `0.34.1`, más `0.13.0`. El pie pasa de 8 enlaces a 21.

## [0.34.1]

### Deprecated
- **La capa de compatibilidad con `theme-gaia` queda marcada en el código**, no solo en prosa. 64 anotaciones `@deprecated` con su equivalente de CEICOL: las 5 claves de paleta en `Palette`/`PaletteOptions` y las 27 variantes tipográficas en `TypographyVariants`/`TypographyVariantsOptions`. La política de deprecación ya lo exigía y el README ya afirmaba que estaban marcadas; ahora es cierto.
- **Los tres botones de mapa de región no tendrán equivalente.** `gaia-amazonia`, `gaia-panamazonia` y `gaia-macroterritorio` se retirarán en `1.0` **sin sustituto en el sistema**: un distintivo de territorio es del dominio de un visor geográfico, no de la marca, y sus únicos usos estaban en un solo producto. El README documenta cómo reconstruirlo en el producto — sus degradados eran los pares `accent`/`primary`/`warning` del sistema escritos a mano, así que no hace falta ningún literal.

### Documentation
- **`CONTRIBUTING` › Publicar una versión, corregido.** Tres cosas que la guía no decía o decía al revés: (1) `npm run release` se ejecuta **en `main` y después del merge**, porque su paso 3 hace `git push origin main`; (2) **no hay que mover el `[Unreleased]` a mano** —el paso 1.5 lo hace y es idempotente, así que moverlo antes deja una sección de versión vacía—; y (3) el arreglo automático de los enlaces de comparación del pie **no puede funcionar en este repositorio**: usa `git describe --tags`, pero el paso 4 crea el tag sobre el commit `build:` y el paso 5 retrocede `main`, dejando el tag **un commit por delante**. `git describe` solo ve tags alcanzables desde HEAD. Por eso el enlace `[Unreleased]` sigue en `v0.27.0...HEAD` con la versión en 0.34.0, siete releases. El arreglo del script queda anotado para su propio `fix:`.
- **Guía de migración de la capa compat en el README**: tabla de canje de claves de paleta (alias literales, el píxel no se mueve), de variantes de botón (componente por otro, se compara en pantalla) y de la escala tipográfica (`variant` da el escalón, `sx` el peso).
- **Se documenta qué avisa y qué no.** El `@deprecated` de los tipos solo lo marca el editor donde hay **acceso a propiedad** —`theme.palette.cta.main`, `theme.typography.h3Medium`—; en las formas de cadena —`variant="h3Medium"`, `color="cta"`, `sx={{ typography: "…" }}`— TypeScript no emite nada, porque el valor es un literal dentro de una unión y no una referencia a un símbolo. Comprobado con `getSuggestionDiagnostics` de la API del compilador. El README publica las reglas de `no-restricted-syntax` que sí las cazan, y explica por qué buscan el literal en cualquier posición: en un producto real un 22 % de los usos no están en el atributo.

## [0.34.0]

### Added
- **Sistema de movimiento.** Tokens: `duration.instant` (90ms) y easings `standard`/`in` (además del `out` de marca) → `--cei-duration-*` / `--cei-ease-*`, y utilidades Tailwind `duration-*` / `ease-*` (paridad CSS↔MUI↔Tailwind). Microinteracción de **press** (`scale`) en icon buttons (CSS + MUI). Personalidad "sutil y precisa".

### Changed
- **Accesibilidad de movimiento global.** `MuiCssBaseline` ahora incluye el reset de `prefers-reduced-motion: reduce` para todo el árbol (una sola vez), además de los guards existentes en la capa CSS.

## [0.33.4]

### Added
- Primitivo **`--cei-primary-lighter`** (`#3cbfe0`) — azul de marca brillante para superficies oscuras.

### Fixed
- **Accesibilidad: contraste del texto de marca en dark.** El texto/borde/ícono con `--cei-brand` en tema oscuro derivaba de `--cei-primary-light` (`#0391b2`), que sobre las superficies oscuras daba ~4:1 (**fallaba WCAG AA**). Ahora el rol `brand` en dark usa `--cei-primary-lighter` (`#3cbfe0`), con **AAA (≥7:1)** sobre `surface-brand/slate/deep`. Los rellenos activos que llevan texto blanco (toggle de icon-button, ítem de paginación seleccionado) pasan a `--cei-primary` fijo para conservar el blanco legible (AA) en ambos temas.

## [0.33.3]

### Added
- **Más estados de componente** (paridad CSS + MUI): `disabled` en `.cei-tab` y `.cei-page` (+ `Mui-disabled` en `MuiTab`); **paso con error** `.cei-step--error` (+ `Mui-error` en `MuiStepIcon`); y **anillo de foco visible** en `.cei-link` (faltaba — accesibilidad de teclado).

## [0.33.2]

### Added
- **Estado válido en campos** (complementa a `error`): `.cei-input--success` + `.cei-field__success` en CSS, y `color="success"` con borde verde persistente en `MuiOutlinedInput` (React). Guía de uso en la doc: reservarlo para confirmación que aporta (validación asíncrona, reglas complejas, formularios largos), no para todo campo.

## [0.33.1]

### Added
- **Estados de componente en la capa CSS** (paridad con el tema MUI): `disabled` en `.cei-icon-btn`, `.cei-input`, `.cei-select`, `.cei-textarea`, `.cei-check` y `.cei-switch`; y toggle activo por `[aria-pressed="true"]` en `.cei-icon-btn--outline`/`--glass`. Permite documentar los estados estáticos sin drift (hover/foco siguen siendo vivos en la doc, no se falsifican).

## [0.33.0]

### Added
- **`MuiSwitch` estilizado como el `.cei-switch` del DS**: compacto (40×22), pista `--cei-line-strong` que pasa a `--cei-brand` al activar (voltea en dark), pulgar de 18px con `shadow-sm`. Antes los switches en React eran los de MUI por defecto (voluminosos, fuera de la escala del DS).
- **Espejos MUI de componentes que solo existían en CSS**: `MuiCard`, `MuiCheckbox`, `MuiSelect`, `MuiSkeleton`, `MuiBreadcrumbs` y `MuiStepper` (`StepIcon`/`StepLabel`/`StepConnector`) — reflejan sus clases `.cei-*` para que React/MUI y CSS se vean igual (antes la doc mostraba estilos CSS sin equivalente en MUI). Se formaliza el principio de **paridad CSS ↔ MUI ↔ Tailwind** en `CONTRIBUTING.md`.

### Changed
- **`MuiDialogActions` con padding proporcional** (`16/24/24`, alineado a los 24px del contenido, como `.cei-modal`) para que los botones de acción no queden pegados al borde. Antes usaban el padding por defecto de MUI (8px → botones al filo).

## [0.32.0]

### Added
- Tokens de sombra **`button`** y **`buttonHover`** (CTA de marca) en `shadows` → `--cei-shadow-button` / `--cei-shadow-button-hover`.

### Changed
- **Los botones MUI ahora consumen los tokens de radio y padding del DS.** `MuiButton` heredaba `shape.borderRadius: 4px` (esquinas casi rectas), desalineado con `.cei-btn` (`--cei-radius-md` = 12px). Ahora `root` fija `borderRadius: borderRadius.md` y `sizeMedium` el padding `12×24px` (`spacingConstants.xsm/md`), igualando el botón React/MUI con el de CSS/Tailwind.
- **Sombra de botón tokenizada.** `cei-primary`, `cei-large` (theme) y `.cei-btn--primary` (CSS) usaban un `rgba` hardcodeado; ahora usan `shadows.button` / `shadows.buttonHover`.

## [0.31.0]

### Added
- **Estado presionado (`aria-pressed`) en los botones de ícono.** Las variantes `cei-icon-outline` / `cei-icon-glass` (en `MuiButton` y `MuiIconButton`, más los clones compat `gaia-icon-*`) ahora responden a `aria-pressed="true"` con el mismo aspecto activo que `:active`/`.Mui-active` (relleno de marca + icono blanco / vidrio). Un toggle solo necesita `aria-pressed={activo}` — ya no hace falta hardcodear el fondo activo.

### Fixed
- **Icono invisible al activar en dark.** El patrón previo de los consumidores (`backgroundColor: activo ? "primary.light"`) colisionaba en tema oscuro con el color del icono (`--cei-brand` = `--cei-primary-light` = mismo `#0391b2`). Con el estado `aria-pressed` del DS, el activo usa relleno de marca + icono blanco, con contraste en claro y oscuro.

## [0.30.0]

### Added
- **Variantes CSS `.cei-icon-btn--outline` / `.cei-icon-btn--glass`** en `components.css`, espejo de las variantes MUI `cei-icon-outline`/`cei-icon-glass`. Armoniza el botón de ícono entre stacks: la capa CSS (Astro/HTML) ahora tiene las mismas dos variantes que React/MUI, con roles que voltean en dark.

## [0.29.0]

### Added
- **Estilo de `MuiIconButton`.** Antes el theme no estilizaba `IconButton` (los `cei-icon-*` eran solo variantes de `MuiButton`), así que los `<IconButton>` quedaban MUI plano. Ahora: `root` con un **default global** sutil (color de marca + fondo en hover, transición) que respeta el `color` prop, y **variantes opt-in por `className`** `cei-icon-outline`/`cei-icon-glass` (MUI 9 no expone prop `variant` en IconButton), con el mismo aspecto que sus equivalentes de botón.

## [0.28.0]

### Added
- **Token `fontSize.h4`** (`--cei-font-size-h4`, `text-h4` en Tailwind, `fontSize.h4` en DTCG) = `clamp(1rem, …, 1.125rem)` (16→18px). Ahora `h4` es un paso de escala de primera clase, documentado en el espécimen en vivo de la doc, no solo una variante MUI.

### Fixed
- **Paridad de `.cei-h4`.** La utilidad CSS `.cei-h4` apuntaba a `--cei-font-size-h3` (20–24px), desalineada con la variante MUI `h4` (16–18px tras acotarla). Ahora usa `--cei-font-size-h4`, quedando ambas superficies (CSS/Tailwind y React/MUI) en el mismo tamaño.

## [0.27.0]

### Fixed
- **`glassEffect` voltea en dark.** El objeto `glassEffect` hardcodeaba `rgba(255,255,255,…)` (fondo y borde), por lo que los overlays de vidrio se quedaban claros en tema oscuro. Ahora usa el rol semántico **`--cei-bg-glass`** (deriva de `--cei-bg-raised`) para el fondo y **`--cei-line`** para el borde, con fallback. Afecta a la variante de botón `cei-icon-glass` y a cualquier consumidor que use el token.

## [0.26.0]

### Changed
- **Tipografía `h4`** acotada a **máx `1.125rem`** (18px), fluido 16→18px, para títulos compactos (cabeceras de panel/collapse). Antes 20–24px. Los consumidores que usan `variant="h4"` heredan el nuevo tamaño (sin hardcodear).

## [0.25.0]

### Fixed
- **AppTheme renderiza en MUI 9.** El palette usaba strings `var(--cei-*)` en `text`/`background`/`divider`, que rompían `alpha()`/`decomposeColor()` de MUI 9 (`Unsupported var(...) color`) en cualquier componente que derive tonos (p. ej. Button). Ahora el palette usa **hex reales** vía `cssVariables` + `colorSchemes` (claro/oscuro), y el tema oscuro de MUI se activa con el **mismo `data-theme`** que la capa CSS (`colorSchemeSelector: '[data-theme="%s"]'`).

### Changed
- El esquema oscuro de MUI ahora deriva correctamente `palette.action.*` y `text.disabled` (antes `mode` quedaba en `light`).

## [0.24.0]

### Added
- **Variantes de icon-button `cei-icon-glass` / `cei-icon-outline`** (API CEICOL): reemplazo moderno de `gaia-icon-glass`/`gaia-icon-outline`. Mismo aspecto, pero el color usa el rol `--cei-brand` (voltea con el tema).

### Changed
- Peer `@mui/material` acotado a `>=9` (la API de Alert por severidad requiere MUI 9; antes `>=5`, donde los tints se degradaban).

## [0.23.0]

### Fixed
- **Sombra de marca unificada**: el tinte pasa al primary real (`rgba(0,114,152)`). Antes las sombras `lg`/`premium` y varias de botón usaban un azul fantasma (`#307095`) que no era ningún token.
- **Contraste en tema oscuro**: `.cei-badge`, `.cei-avatar` y `.cei-link` usan `var(--cei-brand)` (voltea) en vez de `--cei-primary-dark` fijo, que quedaba con bajo contraste en oscuro.

### Changed
- **Tipos de paleta**: los colores de marca custom (`accent`, `tech`, `contrast`, `tertiary`, `cta`, `green`, `brown`, `link`) usan un tipo propio `CeiPaletteColor` donde solo `main` es obligatorio. Antes se tipaban como `PaletteColor`, prometiendo un `.dark`/`.contrastText` que en runtime es `undefined`.

### Added
- **Accesibilidad**: `:focus-visible` de marca en icon-button, tab, paginación y acordeón; guarda `prefers-reduced-motion` que desactiva los desplazamientos de hover.
- **Metadata del paquete**: `repository` y `sideEffects` (`["**/*.css"]`) para tree-shaking y trazabilidad.

## [0.22.0]

### Added
- **`tokens.json` (formato W3C Design Tokens / DTCG)** como export `./tokens.json`: artefacto estándar para herramientas y agentes de IA, generado desde los mismos tokens.
- **Preset de Tailwind** generado (`export ./tailwind`): `presets: [require('theme-ceicol/tailwind')]`, colores de marca concretos + roles como `var(--cei-*)`.
- Roles semánticos como **fuente TS** (`src/tokens/semantic.ts`); `semantic.css` ahora se **genera** (antes CSS a mano) — estructura single-source.
- **Gobernanza**: `CHANGELOG`, `CONTRIBUTING`, PR template, `CODEOWNERS`.
- **Quality gates (CI)**: `typecheck`, Stylelint anti-hex, contrato de tokens, **parity check MUI** y **sanity del theme** (`check:theme` — falla si la tipografía tiene `NaN`). `release.sh` no publica si fallan.

### Changed
- Dependencias de desarrollo a últimas estables: **React 19**, **MUI 9** (peer amplio: `react >=18`, `@mui/material >=5`).
- Alert (MUI): estilos por-severidad con la API `variants` (MUI 9 removió los slots `standardSuccess/…`).

### Fixed
- **Escala de títulos MUI (`h1`–`h4`)**: se elimina `responsiveFontSizes()`, que hacía `parseFloat()` sobre los títulos fluidos (`clamp()`) y los convertía en `NaNrem` en `AppTheme` y `GaiaCompatTheme`. El `fluid()` de `typography.ts` ya es responsivo por sí mismo.

## [0.21.0]

### Added
- Tema oscuro completo también para los primitivos CSS `.cei-*`: superficies, texto y bordes ruteados a los roles semánticos con fallback al token crudo.
- Tints de `.cei-badge` y `.cei-alert` adaptables al tema (`color-mix` sobre la superficie activa).

### Changed
- La paleta MUI (`background`, `text`, `divider`) y los overrides de componentes referencian los roles (`var(--cei-*)`) con fallback: el tema oscuro de MUI usa la misma fuente de verdad que el CSS, sin paleta dark duplicada.

## [0.14.0 – 0.20.0]

### Added
- **Capa semántica** (`semantic.css`): roles de superficie, texto, borde, marca y elevación, con mapa claro y bloque `[data-theme="dark"]`.
- **Tema oscuro** conmutable por atributo `data-theme` (una sola fuente de verdad para CSS, Tailwind y MUI).
- **Vidrio adaptable**: roles `--cei-bg-glass-soft|glass|strong` y primitivo `.cei-glass`.
- Paleta **tech** (cian/sky) y familia **surface** (superficies oscuras de marca) como tokens.
- Escala **micro** de tipografía (`xs`/`xxs`/`xxxs`) y de espaciado (`xxs`/`xtight`/`xsm`), y `radius-xs`.
- Token de sombra `glowTech`.
- Export `./semantic.css`.

## [0.13.0]

### Added
- Overrides MUI de componentes: Alert, Chip, Dialog, Tabs, Table, Avatar, Accordion, Pagination.

## [0.9.0 – 0.12.0]

### Added
- Librería de componentes CSS `.cei-*` (botón, link, tipografía, card, badge, alert, formularios, feedback, navegación, colapsables, tabla).

### Changed
- Escala canónica de espaciado y radios unificada a los valores de CEICOL (landing).

## [0.1.0 – 0.8.0]

### Added
- Fundación: tema MUI (`AppTheme`, `GaiaCompatTheme`), tokens de marca, tipografía y espaciado.
- Variantes de botón `cei-*` y vocabulario de compatibilidad con `theme-gaia`.
- Salida de tokens en tres formatos desde una única fuente: tema MUI, `tokens.css` (custom properties) y export JS para Tailwind.
- Distribución vía tags de Git inmutables + script de release.

---

> Historial consolidado: las versiones previas a `0.13.0` se agrupan por hitos.
> A partir de aquí, cada versión se documenta individualmente bajo `[Unreleased]`.

[Unreleased]: https://github.com/ceicol/theme-ceicol/compare/v0.41.1...HEAD
[0.41.1]: https://github.com/ceicol/theme-ceicol/compare/v0.41.0...v0.41.1
[0.41.0]: https://github.com/ceicol/theme-ceicol/compare/v0.40.1...v0.41.0
[0.40.1]: https://github.com/ceicol/theme-ceicol/compare/v0.40.0...v0.40.1
[0.40.0]: https://github.com/ceicol/theme-ceicol/compare/v0.39.1...v0.40.0
[0.39.1]: https://github.com/ceicol/theme-ceicol/compare/v0.39.0...v0.39.1
[0.39.0]: https://github.com/ceicol/theme-ceicol/compare/v0.38.0...v0.39.0
[0.38.0]: https://github.com/ceicol/theme-ceicol/compare/v0.37.0...v0.38.0
[0.37.0]: https://github.com/ceicol/theme-ceicol/compare/v0.36.0...v0.37.0
[0.36.0]: https://github.com/ceicol/theme-ceicol/compare/v0.35.0...v0.36.0
[0.35.0]: https://github.com/ceicol/theme-ceicol/compare/v0.34.1...v0.35.0
[0.34.1]: https://github.com/ceicol/theme-ceicol/compare/v0.34.0...v0.34.1
[0.34.0]: https://github.com/ceicol/theme-ceicol/compare/v0.33.4...v0.34.0
[0.33.4]: https://github.com/ceicol/theme-ceicol/compare/v0.33.3...v0.33.4
[0.33.3]: https://github.com/ceicol/theme-ceicol/compare/v0.33.2...v0.33.3
[0.33.2]: https://github.com/ceicol/theme-ceicol/compare/v0.33.1...v0.33.2
[0.33.1]: https://github.com/ceicol/theme-ceicol/compare/v0.33.0...v0.33.1
[0.33.0]: https://github.com/ceicol/theme-ceicol/compare/v0.32.0...v0.33.0
[0.32.0]: https://github.com/ceicol/theme-ceicol/compare/v0.31.0...v0.32.0
[0.31.0]: https://github.com/ceicol/theme-ceicol/compare/v0.30.0...v0.31.0
[0.30.0]: https://github.com/ceicol/theme-ceicol/compare/v0.29.0...v0.30.0
[0.29.0]: https://github.com/ceicol/theme-ceicol/compare/v0.28.0...v0.29.0
[0.28.0]: https://github.com/ceicol/theme-ceicol/compare/v0.27.0...v0.28.0
[0.27.0]: https://github.com/ceicol/theme-ceicol/compare/v0.26.0...v0.27.0
[0.26.0]: https://github.com/ceicol/theme-ceicol/compare/v0.25.0...v0.26.0
[0.25.0]: https://github.com/ceicol/theme-ceicol/compare/v0.24.0...v0.25.0
[0.24.0]: https://github.com/ceicol/theme-ceicol/compare/v0.23.0...v0.24.0
[0.23.0]: https://github.com/ceicol/theme-ceicol/compare/v0.22.0...v0.23.0
[0.22.0]: https://github.com/ceicol/theme-ceicol/compare/v0.21.0...v0.22.0
[0.21.0]: https://github.com/ceicol/theme-ceicol/compare/v0.13.0...v0.21.0
[0.13.0]: https://github.com/ceicol/theme-ceicol/releases/tag/v0.13.0
