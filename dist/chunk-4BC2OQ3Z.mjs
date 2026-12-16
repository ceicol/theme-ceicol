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

export {
  brandColors,
  fluid,
  fontFamilies,
  fontSizes,
  typography,
  glassEffect,
  elevationRoles,
  customShadowsArray,
  shadows,
  borderRadius,
  spacingConstants,
  animations,
  transitionStyles
};
