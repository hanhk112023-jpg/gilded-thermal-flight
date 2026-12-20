// Gilded Thermal entry program (Node 22, standard library only).
//
// The game itself is the static page in game/index.html — one self-contained
// canvas game with no network requests. This program hands it in: it copies
// game/ and screenshots/ beside this file into the output directory
// (/output in the grader, or $MAKEFUN_OUTPUT_DIR locally) and writes
// dossier.json there with the vendored make.fun library, which packs the
// screenshots and the game's text for the judge.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play it:    node serve.ts   (http://localhost:8080)

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps: at most 4 screenshots of 256 KiB each, and the game
// tree bounded in files, total bytes, and path length. text_max_bytes is
// the one cap that shapes dossier.json itself.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('dossier.json written to ' + out);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('main.ts: no dossier.json written: ' + err.message);
  console.error('Check screenshots/ holds 1-4 PNG/JPEG files under 256 KiB each,');
  console.error('and game/index.html exists at the root of game/.');
  process.exitCode = 1;
}
