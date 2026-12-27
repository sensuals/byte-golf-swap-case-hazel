


const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name))
    writeFileSync(path.split('in').join('out'), readFileSync(path, 'utf8').replace(/[a-z]/gi, c => c < 'a' ? c.toLowerCase() : c.toUpperCase()));
}

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path'