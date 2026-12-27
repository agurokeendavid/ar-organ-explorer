import { getPublishedOrgans } from '../../../data/content';
import { getVideo } from '../videoAssets';

describe('videoAssets', () => {
  it('has one video for every published topic', () => {
    for (const organ of getPublishedOrgans()) {
      expect(getVideo(organ.id)).toBeDefined();
    }
  });

  it('has no video for hidden topics', () => {
    expect(getVideo('brain')).toBeUndefined();
    expect(getVideo('kidneys')).toBeUndefined();
  });
});
