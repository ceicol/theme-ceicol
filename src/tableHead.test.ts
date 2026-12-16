import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Theme } from '@mui/material/styles';
import { describe, expect, it } from 'vitest';
import theme, { GaiaCompatTheme } from './theme';
import { semanticRoles } from './tokens/semantic';

// La cabecera de tabla tiene fondo propio: un 5 % del texto sobre la superficie
// de la tabla. Sale de dos roles, así que voltea con el tema sin valor de oscuro,
// y se separa de las filas sin el gris pizarra de `--cei-bg-sunken`, que en
// oscuro no casa con `--cei-bg-raised` y es el de la fila con el ratón encima.
const FONDO_CABECERA = 'color-mix(in srgb, var(--cei-fg) 5%, var(--cei-bg-raised))';

const rol = (nombre: string) =>
  semanticRoles.flatMap((grupo) => Object.entries(grupo.roles)).find(([n]) => n === nombre)?.[1];

describe('el rol del fondo de la cabecera de tabla', () => {
  it('es un 5 % de --cei-fg sobre --cei-bg-raised', () => {
    expect(rol('bg-table-head')?.light).toBe(FONDO_CABECERA);
  });

  it('no lleva valor de oscuro: voltea por los dos roles de los que sale', () => {
    const r = rol('bg-table-head');
    expect(r).toBeDefined();
    expect(r?.dark).toBeUndefined();
  });
});

describe.each([
  ['AppTheme', theme],
  ['GaiaCompatTheme', GaiaCompatTheme],
])('%s: la cabecera de MuiTableCell', (_, t) => {
  const cabecera = (t as Theme).components?.MuiTableCell?.styleOverrides?.head as Record<string, string>;

  it('pinta el fondo con el rol, con un respaldo para cuando no se carga semantic.css', () => {
    expect(cabecera.backgroundColor).toMatch(/^var\(--cei-bg-table-head, color-mix\(in srgb, #[0-9a-f]{6} 5%, #[0-9a-f]{6}\)\)$/);
  });

  it('separa la cabecera de las filas con 1 px de --cei-line', () => {
    expect(cabecera.borderBottom).toMatch(/^1px solid var\(--cei-line, #[0-9a-f]{6}\)$/);
  });
});

describe('la cabecera de .cei-table', () => {
  const css = readFileSync(resolve(process.cwd(), 'src/components.css'), 'utf8');
  const regla = (selector: string) =>
    css.match(new RegExp(`${selector.replace(/\./g, '\\.')} \\{([^}]*)\\}`))?.[1] ?? '';
  const reglaTh = regla('.cei-table th');
  const reglaCabecera = regla('.cei-table thead th');

  it('pinta el fondo con el rol en las celdas de la cabecera, como la de MUI', () => {
    expect(reglaCabecera).toMatch(/background: var\(--cei-bg-table-head, color-mix\(in srgb, var\(--cei-text-body\) 5%, var\(--cei-background-paper\)\)\);/);
  });

  // Una celda `<th scope="row">` encabeza su fila dentro del cuerpo: es cuerpo, no cabecera,
  // y en MUI tampoco lleva el fondo (su variante es la de cuerpo).
  it('no pinta ese fondo en las celdas que encabezan una fila del cuerpo', () => {
    expect(reglaTh).not.toMatch(/background/);
  });

  it('separa la cabecera de las filas con 1 px de --cei-line, como la de MUI', () => {
    expect(reglaTh).toMatch(/border-bottom: 1px solid var\(--cei-line, var\(--cei-border-light\)\);/);
  });
});
