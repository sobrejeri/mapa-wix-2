import { readFileSync } from 'node:fs';
import { join } from 'node:path';

type JsonValue = Record<string, unknown> | Array<unknown>;

function loadJson(relativePath: string): JsonValue {
  const fullPath = join(__dirname, '..', '..', 'data', relativePath);
  return JSON.parse(readFileSync(fullPath, 'utf-8')) as JsonValue;
}

function runSeedPreview() {
  const rotas = loadJson('rotas.json') as Array<unknown>;
  const veiculos = loadJson('veiculos.json') as Array<unknown>;
  const adicionais = loadJson('adicionais.json') as Array<unknown>;
  const precos = loadJson('precos.json') as Array<unknown>;
  const sazonalidade = loadJson('sazonalidade.json') as Record<string, unknown>;

  console.log('Seed preview Giro Jeri');
  console.log({
    rotas: rotas.length,
    veiculos: veiculos.length,
    adicionais: adicionais.length,
    precos: precos.length,
    sazonalidade,
  });
}

runSeedPreview();
