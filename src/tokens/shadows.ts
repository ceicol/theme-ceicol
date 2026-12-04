// ============================================================
//  CEICOL — Sombras y efectos
//  Valores tomados de styles.css (:root).
// ============================================================

// Efecto vidrio. Usa el rol semántico --cei-bg-glass (deriva de --cei-bg-raised),
// por lo que voltea automáticamente en dark. El borde usa --cei-line para
// acompañar el tema. Ambos con fallback por si la capa semantic.css no se cargó.
export const glassEffect = {
  background: 'var(--cei-bg-glass, color-mix(in srgb, var(--cei-background-paper) 60%, transparent))',
  backdropFilter: 'blur(8px)',
  border: '1px solid var(--cei-line, rgba(255, 255, 255, 0.7))',
};

// Sombras crudas: valores fijos, que no voltean con el tema. Alimentan los roles
// de elevación en claro y sirven para efectos de marca puntuales.
const rawShadows = {
  sm: '0 1px 3px rgba(15, 23, 42, 0.05)',
  md: '0 4px 6px -1px rgba(15, 23, 42, 0.05), 0 2px 4px -2px rgba(15, 23, 42, 0.05)',
  lg: '0 10px 15px -3px rgba(0, 114, 152, 0.08), 0 4px 6px -4px rgba(0, 114, 152, 0.08)',
  premium: '0 20px 40px -15px rgba(0, 114, 152, 0.12)',
};

// Roles de elevación del DS («Sombras y elevación»): voltean con el tema. En claro
// valen lo mismo que sm, md y lg; en oscuro se profundizan. Para superficies de UI
// se usa siempre el rol, nunca la sombra cruda: la cruda es de claro y en oscuro no
// se ve. El segundo valor es el de claro, por si la capa semantic.css no se cargó.
export const elevationRoles = {
  resting: `var(--cei-elevation-1, ${rawShadows.sm})`, // reposo: tarjetas y superficies base
  floating: `var(--cei-elevation-2, ${rawShadows.md})`, // flotante: popovers, menús y desplegables
  overlay: `var(--cei-elevation-3, ${rawShadows.lg})`, // overlay: modales, diálogos y cajones
};

// MUI espera un array de 25 sombras (índice 0..24). Cada elevación va al rol que le
// toca por su función: 1 a 3 reposo (Paper, Card, Accordion); 4 a 12 flotante
// (AppBar, Snackbar, Menu, Popover, Select); 13 a 24 overlay (Drawer, Dialog).
export const customShadowsArray = Array.from({ length: 25 }, (_, elevation) => {
  if (elevation === 0) return 'none';
  if (elevation <= 3) return elevationRoles.resting;
  if (elevation <= 12) return elevationRoles.floating;
  return elevationRoles.overlay;
});

// Acceso semántico directo a las sombras crudas (para sx / styled)
export const shadows = {
  sm: rawShadows.sm,
  md: rawShadows.md,
  lg: rawShadows.lg,
  premium: rawShadows.premium,
  glow: '0 0 30px rgba(13, 148, 136, 0.08)', // halo ambiental (acento turquesa)
  glowTech: '0 0 8px rgba(34, 211, 238, 0.55)', // glow tenue y brillante (cian tech: nodos, indicadores activos)
  button: '0 4px 14px rgba(0, 114, 152, 0.2)', // sombra de CTA de marca (reposo)
  buttonHover: '0 6px 20px rgba(0, 114, 152, 0.3)', // sombra de CTA de marca (hover)
};
