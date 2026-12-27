import { readFileSync } from 'fs';
import { join } from 'path';
import { APP_DEVELOPER, APP_VERSION } from '../appInfo';
import { getModelCredits } from '../../data/content';

describe('About screen info', () => {
  it('shows the same version as the Android build', () => {
    const gradle = readFileSync(
      join(__dirname, '../../../android/app/build.gradle'),
      'utf8',
    );
    const versionName = /versionName\s+"([^"]+)"/.exec(gradle)?.[1];
    expect(APP_VERSION).toBe(versionName);
  });

  it('credits the developer', () => {
    expect(APP_DEVELOPER).toBe('George Distura');
  });

  it('lists each published model credit once, including view models', () => {
    const credits = getModelCredits();
    expect(new Set(credits).size).toBe(credits.length);
    expect(credits.some(c => c.includes('BodyParts3D'))).toBe(true);
    expect(credits.some(c => c.includes('HuBMAP'))).toBe(true);
  });
});
