// Builds the Android launcher icon from the robot guide (assets/images/robot-happy.png).
//
//   node scripts/build-app-icon.mjs            writes android/app/src/main/res
//   node scripts/build-app-icon.mjs --preview <file.png> [#background]
//
// Android 8+ gets an adaptive icon (background colour + foreground layer, masked by the launcher);
// older versions get ready-made square and round PNGs. The one-colour themed icon for Android 13+
// is hand-drawn in res/drawable/ic_launcher_monochrome.xml. `sharp` comes with gltf-transform.

import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const res = path.join(root, 'android/app/src/main/res');
const robot = path.join(root, 'assets/images/robot-happy.png');

/** Sunny yellow of the Bright Classroom theme (tokens: groups.lessons.solid, light). */
const BACKGROUND = '#FFC83D';

// Adaptive icon geometry, dp: a 108 canvas of which launchers show the middle 72 or less.
const CANVAS = 108;
const VISIBLE = 72;
// The head fills the safe zone and the body runs off the bottom edge.
const ROBOT = { size: 72, left: 18.5, top: 22 };

const densities = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };

async function foreground(scale) {
  const size = Math.round(CANVAS * scale);
  const input = await sharp(robot).resize(Math.round(ROBOT.size * scale)).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: '#0000' } })
    .composite([
      { input, left: Math.round(ROBOT.left * scale), top: Math.round(ROBOT.top * scale) },
    ])
    .png()
    .toBuffer();
}

/** What a launcher shows: the middle of both layers, cut to a shape. `radius` is 0–0.5. */
async function masked(size, radius, background) {
  const scale = (size / VISIBLE) * 2; // drawn at 2x, then reduced, for smooth edges
  const full = Math.round(CANVAS * scale);
  const inset = Math.round(((CANVAS - VISIBLE) / 2) * scale);
  const side = size * 2;
  const flat = await sharp({
    create: { width: full, height: full, channels: 4, background },
  })
    .composite([{ input: await foreground(scale) }])
    .png()
    .toBuffer();
  const r = side * radius;
  const mask = Buffer.from(
    `<svg width="${side}" height="${side}"><rect width="${side}" height="${side}" rx="${r}"/></svg>`,
  );
  const cut = await sharp(flat)
    .extract({ left: inset, top: inset, width: side, height: side })
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer();
  return sharp(cut).resize(size).png({ compressionLevel: 9 }).toBuffer();
}

const ROUND = 0.5;
const SQUARE = 0.2;

if (process.argv[2] === '--preview') {
  const backgrounds = process.argv.slice(4);
  const list = backgrounds.length ? backgrounds : [BACKGROUND];
  const tiles = [];
  for (const [row, bg] of list.entries()) {
    const top = 20 + row * 320;
    tiles.push({ input: await masked(288, ROUND, bg), left: 20, top });
    tiles.push({ input: await masked(288, SQUARE, bg), left: 330, top });
    tiles.push({ input: await masked(96, ROUND, bg), left: 650, top });
    tiles.push({ input: await masked(48, ROUND, bg), left: 770, top });
  }
  await sharp({
    create: { width: 840, height: 320 * list.length + 10, channels: 4, background: '#8A93A6' },
  })
    .composite(tiles)
    .png()
    .toFile(process.argv[3]);
} else {
  for (const [name, scale] of Object.entries(densities)) {
    const dir = path.join(res, `mipmap-${name}`);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, 'ic_launcher_foreground.png'), await foreground(scale));
    await writeFile(path.join(dir, 'ic_launcher.png'), await masked(48 * scale, SQUARE, BACKGROUND));
    await writeFile(
      path.join(dir, 'ic_launcher_round.png'),
      await masked(48 * scale, ROUND, BACKGROUND),
    );
  }
  await writeFile(
    path.join(res, 'values/ic_launcher_background.xml'),
    `<resources>\n    <!-- Written by scripts/build-app-icon.mjs -->\n    <color name="ic_launcher_background">${BACKGROUND}</color>\n</resources>\n`,
  );
  console.log('Launcher icon written to', path.relative(root, res));
}
