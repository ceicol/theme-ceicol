import type { Theme } from '@mui/material/styles';
import { describe, expect, it } from 'vitest';
import theme, { GaiaCompatTheme } from './theme';

// La elevación en oscuro, como la define el DS («Sombras y elevación»): tres roles
// que voltean con el tema —reposo, flotante y overlay— y ninguna superficie más
// clara que su token. MUI, por defecto, aclara en oscuro cada Paper con un
// degradado blanco según su elevación, y sus sombras eran las de claro, que en
// oscuro no se ven.
const SOMBRA_FIJA_SM = '0 1px 3px rgba(15, 23, 42, 0.05)';
type ThemeConVars = Theme & {
  colorSchemes: { dark?: { overlays?: string[] } };
  generateStyleSheets?: () => unknown;
};

const rolDe = (elevacion: number) => {
  if (elevacion === 0) return null;
  if (elevacion <= 3) return '--cei-elevation-1';
  if (elevacion <= 12) return '--cei-elevation-2';
  return '--cei-elevation-3';
};

describe.each([
  ['AppTheme', theme],
  ['GaiaCompatTheme', GaiaCompatTheme],
])('%s: la elevación en oscuro', (_, t) => {
  const tema = t as ThemeConVars;

  it('no aclara ninguna superficie: los 25 velos del esquema oscuro son «none»', () => {
    const velos = tema.colorSchemes.dark?.overlays ?? [];
    expect(velos).toHaveLength(25);
    expect(velos.filter((v) => v !== 'none')).toEqual([]);
  });

  it('la hoja de estilos que genera no lleva ningún degradado blanco de MUI', () => {
    const hojas = JSON.stringify(tema.generateStyleSheets?.() ?? null);
    expect(hojas).not.toMatch(/linear-gradient\(rgba\(255 255 255/);
  });

  it('cada elevación de MUI usa el rol del DS que le toca: reposo, flotante u overlay', () => {
    const fuera = tema.shadows
      .map((sombra, elevacion) => ({ elevacion, sombra, rol: rolDe(elevacion) }))
      .filter(({ sombra, rol }) => (rol === null ? sombra !== 'none' : !sombra.startsWith(`var(${rol},`)));
    expect(fuera).toEqual([]);
  });

  it('el papel de un diálogo usa el rol de overlay', () => {
    const papel = (tema.components?.MuiDialog?.styleOverrides as { paper?: { boxShadow?: string } } | undefined)?.paper;
    expect(papel?.boxShadow).toMatch(/^var\(--cei-elevation-3,/);
  });

  it('ningún componente usa la sombra fija de claro fuera de su rol', () => {
    const componentes = JSON.stringify(tema.components);
    const usos = componentes.split(SOMBRA_FIJA_SM).length - 1;
    const dentroDelRol = componentes.split(`var(--cei-elevation-1, ${SOMBRA_FIJA_SM})`).length - 1;
    expect(usos).toBeGreaterThan(0);
    expect(usos).toBe(dentroDelRol);
  });
});
