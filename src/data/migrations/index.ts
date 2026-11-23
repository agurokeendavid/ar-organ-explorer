import * as m001 from './001_initial';
import * as m002 from './002_c1_circulatory';

export type Migration = { version: number; statements: string[] };

export const migrations: Migration[] = [
  { version: m001.version, statements: m001.statements },
  { version: m002.version, statements: m002.statements },
];
