const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const { writeTutorConfig } = require('./scripts/write-tutor-config.cjs');

// The online tutor's key comes from the untracked .env (docs/06-ai-tutor.md).
writeTutorConfig();

const defaultConfig = getDefaultConfig(__dirname);

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  resolver: {
    blockList: [/android\/(build|app\/build|app\/\.cxx|\.gradle)\/.*/],
    // Organ models are bundled as assets (src/features/ar/modelAssets.ts).
    assetExts: [...defaultConfig.resolver.assetExts, 'glb'],
  },
};

module.exports = mergeConfig(defaultConfig, config);
