// Ficha para citar: CITATION.cff (GitHub) y .zenodo.json (Zenodo). El DOI de una release es permanente,
// así que la versión, la fecha, el autor y la licencia tienen que ser los de verdad antes de publicarla.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const rd = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('la ficha para citar dice lo mismo que el proyecto y no regala una licencia abierta', () => {
  const pkg = JSON.parse(rd('package.json'));
  const cff = rd('CITATION.cff');
  const zen = JSON.parse(rd('.zenodo.json'));
  const campo = k => cff.match(new RegExp(`^${k}: "?([^"\\n]+)"?$`, 'm'))?.[1];
  const [, version, fecha] = rd('CHANGELOG.md').match(/^## \[(\d+\.\d+\.\d+)\] - (\d{4}-\d{2}-\d{2})$/m);
  assert.equal(version, pkg.version, 'CHANGELOG.md');
  assert.equal(campo('version'), pkg.version, 'versión de CITATION.cff');
  assert.equal(campo('date-released'), fecha, 'fecha de CITATION.cff');
  assert.equal(campo('title'), zen.title, 'título');
  assert.equal(zen.creators.length, 1);
  assert.ok(cff.includes(`orcid: "https://orcid.org/${zen.creators[0].orcid}"`), 'ORCID');
  // Sin licencia declarada, Zenodo pone CC BY 4.0: daría permiso para copiar lo que LICENSE prohíbe copiar.
  assert.equal(zen.license, 'other-closed');
  assert.match(rd('LICENSE'), /Licencia propietaria/);
  assert.equal(campo('license'), undefined, 'CITATION.cff no declara una licencia SPDX');
});
