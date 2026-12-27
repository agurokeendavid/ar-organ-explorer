import * as m001 from './001_initial';
import * as m002 from './002_c1_circulatory';
import * as m003 from './003_profiles';
import * as m004 from './004_video_watch';

export type Migration = { version: number; statements: string[] };

export const migrations: Migration[] = [
  { version: m001.version, statements: m001.statements },
  { version: m002.version, statements: m002.statements },
  { version: m003.version, statements: m003.statements },
  { version: m004.version, statements: m004.statements },
];
