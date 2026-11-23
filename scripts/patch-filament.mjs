// postinstall: react-native-filament 1.11 calls InteractionManager.runAfterInteractions, but
// InteractionManager was removed in React Native 0.87 (still gone in 0.88) and throws on access. Swap in
// requestIdleCallback, RN's recommended replacement, in every build of the helper Metro
// may resolve. This is idempotent and a no-op once Filament ships a fix. See docs/decisions.md.

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const pkg = join(dirname(fileURLToPath(import.meta.url)), '..', 'node_modules', 'react-native-filament');
const files = [
  'src/utilities/withCleanupScope.ts',
  'lib/module/utilities/withCleanupScope.js',
  'lib/commonjs/utilities/withCleanupScope.js',
];

let patched = 0;
for (const rel of files) {
  const file = join(pkg, rel);
  if (!existsSync(file)) continue;
  const before = readFileSync(file, 'utf8');
  const after = before
    .replace(/^import \{ InteractionManager \} from 'react-native';?\r?$/m, '')
    .replace(/(_reactNative\.)?InteractionManager\.runAfterInteractions\(/g, 'requestIdleCallback(');
  if (after !== before) {
    writeFileSync(file, after);
    patched++;
  }
}
console.log(`[patch-filament] patched ${patched} file(s)`);
