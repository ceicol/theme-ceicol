"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/tokens.ts
var tokens_exports = {};
__export(tokens_exports, {
  animations: () => animations,
  borderRadius: () => borderRadius,
  brandColors: () => brandColors,
  fontFamilies: () => fontFamilies,
  fontSizes: () => fontSizes,
  glassEffect: () => glassEffect,
  semanticRoles: () => semanticRoles,
  shadows: () => shadows,
  spacingConstants: () => spacingConstants,
  transitionStyles: () => transitionStyles
});
module.exports = __toCommonJS(tokens_exports);

// src/tokens/colors.ts
var brandColors = {
  // ─── Marca ───
  primary: {
    main: "#007298",
    // Azul CEICOL
    light: "#0391b2",
    lighter: "#3cbfe0",
    // texto/borde de marca en dark — AAA sobre superficies oscuras
    dark: "#005a7a",
    bg: "#e1f0f8"
    // fondo de acento azul claro
  },
  // ─── Acción / datos ───
  accent: {
    main: "#0d9488",
    // Turquesa
    light: "#2dd4bf",
    dark: "#115e59",
    // teal-800 — texto del tono en claro (ver `--cei-fg-accent`)
    lighter: "#5eead4",
    // teal-300 — texto del tono en oscuro
    bg: "#f0fdfa"
  },
  // ─── Acento tech (cian/sky) — secciones oscuras y visualizaciones ───
  //  Acentos brillantes de alto contraste sobre fondos oscuros/tech.
  //  Distintos del turquesa de marca; pensados para dataviz, glows y
  //  detalles en modo oscuro. Disponibles para todos los productos.
  tech: {
    main: "#0ea5e9",
    // sky-500
    light: "#22d3ee",
    // cyan-400 (el más brillante)
    dark: "#0284c7",
    // sky-600
    bg: "#ecfeff"
    // cyan-50
  },
  // ─── Colores funcionales (estado del sistema) ───
  //  `main` es el tono de fondo, trazo e icono grande. Como TEXTO no llega:
  //  sobre su propio velo del 14 % da de 2,22 a 3,89:1 en claro. `dark` (el
  //  paso 800 de su familia) es el texto en claro y `lighter` (el 300) el
  //  texto en oscuro: sobre el velo, de 6,10 a 9,44:1. Se consumen por los
  //  roles `--cei-fg-<tono>`, que voltean solos.
  success: {
    main: "#10b981",
    // Verde — éxito
    light: "#34d399",
    dark: "#065f46",
    // emerald-800
    lighter: "#6ee7b7",
    // emerald-300
    bg: "#ecfdf5"
  },
  warning: {
    main: "#d97706",
    // Ámbar — advertencia
    light: "#f59e0b",
    dark: "#92400e",
    // amber-800 — el 700 se queda en 4,32:1 sobre el velo
    lighter: "#fcd34d",
    // amber-300
    bg: "#fffbeb"
  },
  error: {
    main: "#dc2626",
    // Rojo — error / destructivo (definido en esta fase)
    light: "#ef4444",
    dark: "#991b1b",
    // red-800
    lighter: "#fca5a5",
    // red-300
    bg: "#fef2f2"
  },
  info: {
    main: "#2563eb",
    // Azul informativo (distinto del azul de marca)
    light: "#3b82f6",
    dark: "#1e40af",
    // blue-800
    lighter: "#93c5fd",
    // blue-300
    bg: "#eff6ff"
  },
  // ─── Fondo de énfasis (secciones oscuras, footer) ───
  contrast: {
    main: "#0f172a",
    light: "#1e293b"
  },
  // ─── Superficies oscuras (temas dark de producto) ───
  //  Familia de superficies para UIs en modo oscuro. `brand` es el
  //  azul-petróleo de identidad de CEICOL (heroes/banners dark);
  //  `slate` es el neutro sobrio (mismo valor que contrast); `deep`
  //  es el negro azulado para el fondo más profundo y paneles de datos.
  surface: {
    brand: "#0a2530",
    // petróleo de marca — superficie dark principal
    slate: "#0f172a",
    // slate neutro (= contrast) — superficies sobrias
    deep: "#020617"
    // negro azulado — fondo profundo / paneles tech
  },
  // ─── Compat theme-gaia (deprecado) ───
  // Gaia usaba `cta` como su acento dorado. Se traduce al AZUL de marca
  // de CEICOL (decisión de marca: máxima cohesión en azul, como la landing).
  cta: {
    main: "#007298",
    light: "#0391b2"
  },
  // Gaia expone `link` como token crudo. En CEICOL el link es el azul de marca.
  link: {
    main: "#007298"
  },
  // ─── Texto ───
  text: {
    heading: "#0f172a",
    // títulos / máximo énfasis
    body: "#334155",
    // cuerpo de lectura
    muted: "#64748b",
    // secundario / metainformación
    mutedLight: "#94a3b8",
    // secundario claro (sobre fondos oscuros)
    white: "#ffffff",
    // sobre fondos oscuros
    // Compat theme-gaia (deprecado): Gaia usa text.dark / text.light.
    dark: "#0f172a",
    // → equivale a heading (texto muy oscuro)
    light: "#ffffff"
    // → equivale a white (texto claro sobre fondos oscuros)
  },
  // ─── Superficies ───
  background: {
    default: "#f8fafc",
    // fondo estándar de página
    subtle: "#f1f5f9",
    // secciones alternadas
    paper: "#ffffff",
    // tarjetas, formularios
    // Compat theme-gaia (deprecado): Gaia usa background.main / background.light.
    main: "#f8fafc",
    // → equivale a default
    light: "#ffffff"
    // → equivale a paper
  },
  // ─── Bordes ───
  border: {
    light: "#e2e8f0",
    medium: "#cbd5e1"
  }
};

// src/tokens/layout.ts
var borderRadius = {
  xs: "4px",
  // radios pequeños (chips, inputs densos, detalles)
  sm: "6px",
  md: "12px",
  lg: "18px",
  xl: "24px",
  xxl: "54px",
  round: "50%",
  pill: "9999px"
  // radio máximo (compat theme-gaia)
};
var spacingConstants = {
  xxs: "4px",
  // micro-espaciado (detalles, gaps mínimos)
  xtight: "6px",
  // gaps/paddings ajustados
  xs: "8px",
  xsm: "12px",
  // entre xs y sm
  sm: "16px",
  md: "24px",
  lg: "40px",
  xl: "80px",
  xxl: "140px",
  // Compat theme-gaia (deprecado): alias de nombres que Gaia usa.
  min: "8px",
  // → xs
  base: "16px"
  // → sm
};

// src/tokens/shadows.ts
var glassEffect = {
  background: "var(--cei-bg-glass, color-mix(in srgb, var(--cei-background-paper) 60%, transparent))",
  backdropFilter: "blur(8px)",
  border: "1px solid var(--cei-line, rgba(255, 255, 255, 0.7))"
};
var rawShadows = {
  sm: "0 1px 3px rgba(15, 23, 42, 0.05)",
  md: "0 4px 6px -1px rgba(15, 23, 42, 0.05), 0 2px 4px -2px rgba(15, 23, 42, 0.05)",
  lg: "0 10px 15px -3px rgba(0, 114, 152, 0.08), 0 4px 6px -4px rgba(0, 114, 152, 0.08)",
  premium: "0 20px 40px -15px rgba(0, 114, 152, 0.12)"
};
var elevationRoles = {
  resting: `var(--cei-elevation-1, ${rawShadows.sm})`,
  // reposo: tarjetas y superficies base
  floating: `var(--cei-elevation-2, ${rawShadows.md})`,
  // flotante: popovers, menús y desplegables
  overlay: `var(--cei-elevation-3, ${rawShadows.lg})`
  // overlay: modales, diálogos y cajones
};
var customShadowsArray = Array.from({ length: 25 }, (_, elevation) => {
  if (elevation === 0) return "none";
  if (elevation <= 3) return elevationRoles.resting;
  if (elevation <= 12) return elevationRoles.floating;
  return elevationRoles.overlay;
});
var shadows = {
  sm: rawShadows.sm,
  md: rawShadows.md,
  lg: rawShadows.lg,
  premium: rawShadows.premium,
  glow: "0 0 30px rgba(13, 148, 136, 0.08)",
  // halo ambiental (acento turquesa)
  glowTech: "0 0 8px rgba(34, 211, 238, 0.55)",
  // glow tenue y brillante (cian tech: nodos, indicadores activos)
  button: "0 4px 14px rgba(0, 114, 152, 0.2)",
  // sombra de CTA de marca (reposo)
  buttonHover: "0 6px 20px rgba(0, 114, 152, 0.3)"
  // sombra de CTA de marca (hover)
};

// src/tokens/animations.ts
var animations = {
  // Duración (ms) — escala corta y precisa. Marca de datos: ágil, nunca lento.
  duration: {
    instant: 90,
    // micro-feedback táctil: press, tick, anillo de foco
    fast: 150,
    // hover, color/fondo, cambios de estado pequeños
    normal: 250,
    // transición por defecto
    slow: 300
    // superficies, paneles, reveals mayores
  },
  easing: {
    // Decelerada (entra rápido, asienta suave) — entradas y estados. Firma de la marca.
    out: "cubic-bezier(0.16, 1, 0.3, 1)",
    // Estándar equilibrada — cambios de estado en ambos sentidos.
    standard: "cubic-bezier(0.4, 0, 0.2, 1)",
    // Acelerada — salidas (algo que desaparece).
    in: "cubic-bezier(0.4, 0, 1, 1)"
  }
};
var transitionStyles = {
  fast: `all ${animations.duration.fast}ms ${animations.easing.out}`,
  normal: `all ${animations.duration.normal}ms ${animations.easing.out}`,
  slow: `all ${animations.duration.slow}ms ${animations.easing.out}`,
  // Compat theme-gaia (deprecado): Gaia expone `smooth` y `bounce`.
  // Se mapean al movimiento de CEICOL (rápido y directo).
  smooth: `all ${animations.duration.slow}ms ${animations.easing.out}`,
  bounce: `all ${animations.duration.slow}ms ${animations.easing.out}`
};

// src/utils/fluidTypography.ts
var fluid = (maxPx, minPx, minFloor = 16) => {
  const baseMin = minPx != null ? minPx : Math.round(maxPx * 0.7);
  const minSize = Math.max(baseMin, minFloor);
  const minWidth = 375;
  const maxWidth = 1440;
  const root = 16;
  const slope = (maxPx - minSize) / (maxWidth - minWidth);
  const yAxisIntersection = -minWidth * slope + minSize;
  const minRem = `${(minSize / root).toFixed(4)}rem`;
  const preferred = `${(yAxisIntersection / root).toFixed(4)}rem + ${(slope * 100).toFixed(4)}vw`;
  const maxRem = `${(maxPx / root).toFixed(4)}rem`;
  return `clamp(${minRem}, ${preferred}, ${maxRem})`;
};

// src/tokens/typography.ts
var FONT_DISPLAY = "'Big Shoulders Display', 'Inter', system-ui, sans-serif";
var FONT_BODY = "'Inter', system-ui, -apple-system, sans-serif";
var FONT_MONO = "'JetBrains Mono', monospace";
var WEIGHTS = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800
};
var fontFamilies = {
  display: FONT_DISPLAY,
  body: FONT_BODY,
  mono: FONT_MONO
};
var fontSizes = {
  hero: "clamp(2.5rem, 6vw, 4.5rem)",
  h1: "clamp(2rem, 4.5vw, 2.4rem)",
  h2: "clamp(1.6rem, 3.5vw, 1.9rem)",
  h3: "clamp(1.25rem, 2.5vw, 1.5rem)",
  h4: fluid(24, 20),
  // 20→24px — subtítulo de sección. MOVIDO en el major.
  h5: fluid(18, 16),
  // 16→18px — título compacto. Es el `h4` anterior.
  h6: "1rem",
  // 16px fijo — el más pequeño en display
  // ⚠ ESTA CAPA Y LA DE VARIANTES NO COINCIDEN EN h1, h2 NI h3, y no es un
  // descuido de este cambio: viene de antes. `--cei-font-size-h3` vale
  // `clamp(1.25rem, 2.5vw, 1.5rem)` = 20–24 px, mientras `variant="h3"` vale
  // `fluid(30, 26)` = 26–30 px. **Dos escalas con el mismo nombre y hasta 6 px
  // de diferencia.**
  //
  // Ya ha costado: una tabla de canje se escribió con los valores de los
  // tokens para decidir destinos de variantes, y de ahí salió una corrección
  // equivocada enviada a un producto.
  //
  // `h4`, `h5` y `h6` sí quedan alineados con sus variantes —los tres se
  // declaran arriba con el mismo `fluid()`—, así que la divergencia se reduce
  // a los tres primeros escalones. Unificarlos es otro cambio con su propio
  // alcance: mueve `--cei-font-size-h1` de 38 a 72 px para cualquiera que
  // escriba CSS a mano. Va anotado y no se hace de refilón aquí.
  body: "1rem",
  bodyLg: "1.125rem",
  small: "0.875rem",
  // 14px — texto secundario
  xs: "0.75rem",
  // 12px — captions, metadatos
  xxs: "0.65rem",
  // 10.4px — MÍNIMO ABSOLUTO. Microetiqueta: una o dos
  //                 palabras, mayúsculas, con letter-spacing. Nunca texto
  //                 corrido; para eso el suelo es `xs` (12px).
  /**
   * @deprecated 8.8 px no es un tamaño legible ni siquiera para una etiqueta.
   * Se retira en `1.0`. Migración: usar `xxs` (10.4 px).
   *
   * El comentario que estaba aquí decía «~9px», y ese redondeo es parte del
   * problema: 0.55rem son **8.8** px. Un producto lo aplicó a 366 elementos
   * —chips de categoría, contadores, etiquetas de tipo— sin que nada
   * protestara, porque el token existía y el espécimen de la documentación lo
   * mostraba con una frase completa, como cualquier tamaño de texto.
   * Publicar un tamaño es autorizarlo.
   *
   * Consumidores conocidos: 0. Los 7 usos de Gaia_StoryMap ya están en `xxs`;
   * geo-visor, Gaia_Fichas y Gaia_DMS nunca lo usaron.
   */
  xxxs: "0.55rem"
};
var typography = {
  fontFamily: FONT_BODY,
  // ─── Títulos (Big Shoulders Display) ───
  // Nivel 1 — título de pantalla / hero
  h1: {
    fontFamily: FONT_DISPLAY,
    fontWeight: WEIGHTS.extrabold,
    fontSize: fluid(72, 40),
    lineHeight: 1.1,
    letterSpacing: 0
  },
  // Nivel 2 — título de sección
  h2: {
    fontFamily: FONT_DISPLAY,
    fontWeight: WEIGHTS.extrabold,
    fontSize: fluid(38, 32),
    lineHeight: 1.2,
    letterSpacing: 0
  },
  h3: {
    fontFamily: FONT_DISPLAY,
    fontWeight: WEIGHTS.bold,
    fontSize: fluid(30, 26),
    lineHeight: 1.25
  },
  // ── La rampa son SEIS niveles desde el major ──────────────────────────────
  //
  // Hasta aquí eran cuatro, y la razón entre escalones consecutivos —que es
  // como se juzga una escala— decía que faltaba uno:
  //
  //             @375    @1440
  //   h1 / h2   1.25     1.89
  //   h2 / h3   1.23     1.27
  //   h3 / h4   1.63  ←  1.67  ←   la escala es regular en 1.24 y salta aquí
  //   h4 / body2 0.89    1.00  ←   y el encabezado más pequeño medía IGUAL
  //                                que el cuerpo grande
  //
  // La media geométrica entre `h3` y `h4` cae en 20 px a 375 y 23 a 1440, que
  // es `fluid(24, 20)`. Así que `h4` se mueve ahí y **el `h4` de antes pasa a
  // ser `h5`**, con lo que ningún tamaño desaparece de la rampa: se le pone el
  // nombre que le corresponde por posición.
  //
  // No se deduce de un producto. Que Gaia escribiera 24 px a mano con
  // `h3xlSemibold` era el síntoma; TerraInfo choca por el otro extremo y usa
  // `h5` 33 veces porque cuatro niveles no le alcanzan. Dos productos por
  // caminos opuestos señalan el mismo hueco.
  //
  // **Es breaking y se sabe**: los `variant="h4"` existentes crecen de 18 a 24
  // px a 1440 —124 usos medidos en los cuatro productos Gaia— y cada uno
  // necesita su ronda visual. Va en el major, con la guía de migración.
  //
  // Nivel 4 — subtítulo de sección
  h4: {
    fontFamily: FONT_DISPLAY,
    fontWeight: WEIGHTS.bold,
    fontSize: fluid(24, 20),
    lineHeight: 1.3
  },
  // Nivel 5 — título compacto: cabeceras de panel, de collapse, de tarjeta.
  // Es exactamente el `h4` anterior, para que el escalón no se pierda.
  h5: {
    fontFamily: FONT_DISPLAY,
    fontWeight: WEIGHTS.bold,
    fontSize: fluid(18, 16),
    lineHeight: 1.3
  },
  // Nivel 6 — el más pequeño de la familia display. Fijo: por debajo de 16 px
  // un encabezado en display deja de leerse como encabezado.
  h6: {
    fontFamily: FONT_DISPLAY,
    fontWeight: WEIGHTS.semibold,
    fontSize: "1rem",
    // 16px
    lineHeight: 1.4
  },
  // ─── Cuerpo e interfaz (Inter) ───
  // Nivel 4 — texto de cuerpo
  body1: {
    fontFamily: FONT_BODY,
    fontWeight: WEIGHTS.regular,
    fontSize: "1rem",
    // 16px
    lineHeight: 1.6
  },
  // ⚠ ESTE SLOT ES UN CONTRATO, NO SOLO UN NOMBRE DEL VOCABULARIO.
  //
  // `typography.body2` lo leen DIEZ componentes de MUI por dentro para vestir
  // su propio texto, sin que nadie escriba `variant="body2"`: `TableCell.js`
  // reparte `...theme.typography.body2` en CADA celda de CADA tabla, y otros
  // ocho hacen lo mismo. `ListItemText` lo pide por su nombre.
  //
  // Mientras aquí vivió el valor de autor —18 px, lectura destacada— esos diez
  // recibían una decisión que nadie tomó para ellos. Medido en TerraInfo: toda
  // celda de tabla a 18 px donde MUI de fábrica pone 14, sin un solo número
  // escrito en el producto, y `ListItemText` con el texto SECUNDARIO más
  // grande que el principal.
  //
  // Así que este slot lleva lo que su PAPEL pide dentro de MUI —el cuerpo
  // pequeño— con el valor de CEICOL. El valor de AUTOR se publica aparte, en
  // `MuiTypography.styleOverrides.body2` (src/theme.ts): `variant="body2"`
  // sigue midiendo 18 px y ningún producto cambia una línea.
  //
  // Las dos puertas son distintas y se comprueban en `check-mui-parity.mjs`.
  body2: {
    fontFamily: FONT_BODY,
    fontWeight: WEIGHTS.regular,
    fontSize: fontSizes.small,
    // 14px — el cuerpo pequeño que esos diez suponen
    lineHeight: 1.5
  },
  // Etiqueta de categoría (uppercase, el ".subtitle" de la landing)
  overline: {
    fontFamily: FONT_BODY,
    fontWeight: WEIGHTS.bold,
    fontSize: "0.875rem",
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    lineHeight: 1.4
  },
  // Texto de apoyo (labels, timestamps, captions)
  caption: {
    fontFamily: FONT_BODY,
    fontWeight: WEIGHTS.regular,
    fontSize: "0.875rem",
    // 14px
    lineHeight: 1.5
  },
  button: {
    fontFamily: FONT_BODY,
    fontWeight: WEIGHTS.semibold,
    fontSize: "0.875rem",
    textTransform: "none",
    lineHeight: 1
  }
};

// src/tokens/semantic.ts
var semanticRoles = [
  {
    title: "Superficies",
    roles: {
      bg: { light: "var(--cei-background-default)", dark: "var(--cei-surface-deep)", comment: "fondo de p\xE1gina" },
      "bg-raised": { light: "var(--cei-background-paper)", dark: "var(--cei-surface-brand)", comment: "tarjetas, formularios" },
      "bg-sunken": { light: "var(--cei-background-subtle)", dark: "var(--cei-surface-slate)", comment: "secciones alternadas" },
      // Sale de la superficie de la tabla y del texto, así que voltea con ellos y casa con la
      // tarjeta en los dos temas. No es `bg-sunken`: ese es el de la fila con el ratón encima,
      // y en oscuro es pizarra sobre una tarjeta teal.
      "bg-table-head": { light: "color-mix(in srgb, var(--cei-fg) 5%, var(--cei-bg-raised))", comment: "cabecera de tabla" },
      "bg-inverse": { light: "var(--cei-contrast)", comment: "banners: estable en ambos temas" },
      "bg-footer": { light: "var(--cei-contrast)", dark: "var(--cei-surface-deep)", comment: "footer" },
      "bg-glass-soft": { light: "color-mix(in srgb, var(--cei-bg-raised) 55%, transparent)", comment: "vidrio transl\xFAcido suave" },
      "bg-glass": { light: "color-mix(in srgb, var(--cei-bg-raised) 72%, transparent)", comment: "vidrio transl\xFAcido medio" },
      "bg-glass-strong": { light: "color-mix(in srgb, var(--cei-bg-raised) 85%, transparent)", comment: "vidrio transl\xFAcido fuerte" }
    }
  },
  {
    // ── Por qué existe este grupo ─────────────────────────────────────────
    //
    // Un velo oscurece lo que hay detrás para que el texto encima se lea:
    // sobre fotografía, sobre un mapa, o detrás de un modal. No había token,
    // así que cada producto lo escribía a mano — y salió esto, medido sobre
    // los cuatro productos Gaia:
    //
    //   242 literales rgba(), de los cuales 173 son negro o blanco con alfa
    //   60 valores de opacidad DISTINTOS, con `0.3`, `0.30` y `.25`
    //   escritos de tres formas para el mismo número
    //   rgba(0,0,0,0.6) aparece en los CUATRO productos
    //
    // No era dejadez: los tokens se publican como hex, así que
    // `rgba(var(--cei-…), .55)` no existe y copiar el valor era la única
    // salida. La técnica que lo resuelve ya estaba en este repositorio
    // —`color-mix` en cinco variantes de alerta— pero nunca se aplicó aquí.
    // Y el propio sistema hacía lo mismo: `.cei-modal__overlay` llevaba
    // `rgba(15, 23, 42, 0.55)`, que es el token `slate` a mano.
    //
    // Los peldaños salen de los picos reales de uso, no de mi gusto: sobre
    // negro los productos se agrupan en ~0.2, ~0.35 y ~0.6; sobre blanco en
    // ~0.1 y ~0.18. `scrim-strong` en claro reproduce exacto el velo del
    // modal, así que ese componente no mueve un píxel al adoptarlo.
    //
    // En oscuro el velo es MÁS fuerte y sobre `surface-deep`: un velo pensado
    // para separar de un fondo claro se queda corto cuando la interfaz que lo
    // rodea ya es oscura. **Eso es un juicio y hay que verlo con ojos** — la
    // proporción está elegida, no medida.
    //
    // Para el extremo transparente de un degradado NO hay token ni hace
    // falta: `transparent` ya existe. Los 11 `rgba(…, 0)` de los productos
    // son eso.
    title: "Velos (scrim) \u2014 oscurecen lo que hay detr\xE1s para que el texto se lea",
    roles: {
      "scrim-soft": {
        light: "color-mix(in srgb, var(--cei-surface-slate) 20%, transparent)",
        dark: "color-mix(in srgb, var(--cei-surface-deep) 35%, transparent)",
        comment: "insin\xFAa separaci\xF3n: hover sobre tarjeta con imagen"
      },
      scrim: {
        light: "color-mix(in srgb, var(--cei-surface-slate) 35%, transparent)",
        dark: "color-mix(in srgb, var(--cei-surface-deep) 50%, transparent)",
        comment: "velo de uso general sobre imagen o mapa"
      },
      "scrim-strong": {
        light: "color-mix(in srgb, var(--cei-surface-slate) 55%, transparent)",
        dark: "color-mix(in srgb, var(--cei-surface-deep) 68%, transparent)",
        comment: "detr\xE1s de un modal o panel; en claro = el velo hist\xF3rico del modal"
      },
      "scrim-heavy": {
        light: "color-mix(in srgb, var(--cei-surface-slate) 72%, transparent)",
        dark: "color-mix(in srgb, var(--cei-surface-deep) 85%, transparent)",
        comment: "texto largo sobre fotograf\xEDa a sangre; visor a pantalla completa"
      },
      // Este falta en cuanto intentas usar la escalera de verdad, y se
      // descubrió consumiéndola: un velo cuya intensidad la mueve el scroll o
      // un dato NO puede ser un peldaño fijo, y mezclar más un velo que ya
      // está mezclado no da lo que esperas. Lo que necesita el producto es el
      // color SÓLIDO del que están hechos los peldaños, para poner él el
      // porcentaje.
      //
      // Sin esto la única salida era `color-mix` sobre `--cei-surface-deep`, o
      // sea consumir un primitivo — que es justo lo que la regla del sistema
      // prohíbe, y que `verificar.sh` canta. Publicar una escalera sin su base
      // era empujar a saltarse la regla.
      "scrim-base": {
        light: "var(--cei-surface-slate)",
        dark: "var(--cei-surface-deep)",
        comment: "color s\xF3lido del velo: para velos de intensidad variable, con color-mix"
      }
    }
  },
  {
    title: "Texto",
    roles: {
      fg: { light: "var(--cei-text-body)", dark: "var(--cei-text-white)", comment: "texto por defecto" },
      "fg-strong": { light: "var(--cei-text-heading)", dark: "var(--cei-text-white)", comment: "t\xEDtulos / m\xE1ximo \xE9nfasis" },
      "fg-muted": { light: "var(--cei-text-muted)", dark: "var(--cei-text-muted-light)", comment: "secundario / metadatos" },
      "fg-on-inverse": { light: "var(--cei-text-white)", dark: "var(--cei-text-white)", comment: "texto sobre superficie inversa" },
      "fg-on-brand": { light: "var(--cei-text-white)", dark: "var(--cei-text-white)", comment: "texto sobre color de marca" }
    }
  },
  {
    // ── Por qué existe este grupo ─────────────────────────────────────────
    //
    // El badge de estado —`.cei-badge--success` y `<Chip color="success">`—
    // pintaba su texto con el tono crudo sobre un velo del 14 % del mismo
    // tono. Como fondo el tono funciona; como texto no. Medido sobre el velo:
    //
    //   claro    primary 4,45  info 4,24  error 3,89  accent 3,17  warning 2,75  success 2,22
    //   oscuro   warning 4,27  accent 3,53  error 3,12  info 2,69
    //
    // Ninguno llegaba a 4,5:1 en claro, y el verde, el tono de «completado»,
    // se quedaba en la mitad. Los productos lo copiaban tal cual —ili-otl
    // pinta sus estados a 2,22:1— o inventaban otro chip con tonos elegidos a
    // mano, que es justo lo que un sistema de diseño tiene que ahorrar.
    //
    // Estos roles son el tono cuando tiene que leerse: el paso 800 de su
    // familia en claro y el 300 en oscuro —de 6,10 a 9,44:1 sobre el velo, y
    // más sobre `--cei-bg-raised`—. La marca usa sus propios `primary-dark` y
    // `primary-lighter`. Sirven para texto, iconos y trazos de estado. Para
    // enlaces y acciones sigue siendo `--cei-brand`.
    title: "Texto de estado \u2014 el tono cuando tiene que leerse",
    roles: {
      "fg-primary": { light: "var(--cei-primary-dark)", dark: "var(--cei-primary-lighter)", comment: "texto de marca sobre su velo (badge base)" },
      "fg-accent": { light: "var(--cei-accent-dark)", dark: "var(--cei-accent-lighter)", comment: "texto del turquesa sobre su velo" },
      "fg-success": { light: "var(--cei-success-dark)", dark: "var(--cei-success-lighter)", comment: "texto de \xE9xito: completado, publicado" },
      "fg-warning": { light: "var(--cei-warning-dark)", dark: "var(--cei-warning-lighter)", comment: "texto de advertencia: pendiente" },
      "fg-error": { light: "var(--cei-error-dark)", dark: "var(--cei-error-lighter)", comment: "texto de error: fallido, rechazado" },
      "fg-info": { light: "var(--cei-info-dark)", dark: "var(--cei-info-lighter)", comment: "texto informativo: en proceso" },
      // El neutro no tiene tono: en claro el secundario se quedaba en 4,34:1
      // sobre `--cei-bg-sunken`, y en oscuro el de cuerpo, blanco, lo volvía el
      // badge más llamativo de la fila. Cuerpo en claro, secundario en oscuro.
      "fg-neutral": { light: "var(--cei-text-body)", dark: "var(--cei-text-muted-light)", comment: "texto del estado neutro: borrador" }
    }
  },
  {
    title: "Bordes",
    roles: {
      line: { light: "var(--cei-border-light)", dark: "color-mix(in srgb, var(--cei-text-white) 12%, transparent)" },
      "line-strong": { light: "var(--cei-border-medium)", dark: "color-mix(in srgb, var(--cei-text-white) 22%, transparent)" }
    }
  },
  {
    title: "Marca (interactivo)",
    roles: {
      brand: { light: "var(--cei-primary)", dark: "var(--cei-primary-lighter)" },
      "brand-hover": { light: "var(--cei-primary-dark)", dark: "var(--cei-primary)" }
    }
  },
  {
    // El hermano del velo, y el mismo hueco: un titular sobre una fotografía
    // necesita separarse del fondo, y no había token. Los valores salen de lo
    // que ya estaba escrito a mano en los productos:
    //
    //   `0 1px 4px rgba(0,0,0,0.2)`  → IDÉNTICO en Geovisor, Fichas y DMS,
    //                                  cuatro veces. El mismo valor inventado
    //                                  tres veces por separado.
    //   StoryMap, sobre fotografía:   0.7 / 0.6 / 0.6 / 0.45, difuminados 4–24
    //
    // Por eso hay dos peldaños y no una escala numérica: el trabajo que hacen
    // es distinto. `subtle` separa texto de interfaz de una superficie con
    // ruido; `media` es para texto encima de una imagen, donde el fondo no se
    // controla y el difuminado tiene que ser mayor.
    //
    // Un resplandor de mucho difuminado sobre un hero —StoryMap tiene uno de
    // 24 px— es una decisión de composición del producto, no del sistema.
    // Constrúyelo con `color-mix` sobre un rol, no con un literal.
    title: "Legibilidad sobre imagen (sombra de texto)",
    roles: {
      "text-shadow-subtle": {
        light: "0 1px 4px color-mix(in srgb, var(--cei-surface-deep) 20%, transparent)",
        comment: "texto de interfaz sobre superficie con ruido; estable en ambos temas"
      },
      "text-shadow-media": {
        light: "0 1px 6px color-mix(in srgb, var(--cei-surface-deep) 60%, transparent)",
        comment: "texto encima de fotograf\xEDa o mapa, donde el fondo no se controla"
      }
    }
  },
  {
    title: "Elevaci\xF3n (sombras como rol \u2014 voltean por tema)",
    roles: {
      "elevation-1": { light: "var(--cei-shadow-sm)", dark: "0 1px 3px rgba(0, 0, 0, 0.4)" },
      "elevation-2": { light: "var(--cei-shadow-md)", dark: "0 4px 12px rgba(0, 0, 0, 0.45)" },
      "elevation-3": { light: "var(--cei-shadow-lg)", dark: "0 12px 30px rgba(0, 0, 0, 0.55)" }
    }
  }
];
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  animations,
  borderRadius,
  brandColors,
  fontFamilies,
  fontSizes,
  glassEffect,
  semanticRoles,
  shadows,
  spacingConstants,
  transitionStyles
});
