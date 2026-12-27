module.exports = {
  preset: '@react-native/jest-preset',
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|react-native-gesture-handler|react-native-reanimated|react-native-screens|react-native-safe-area-context|react-native-worklets|react-native-vector-icons|@react-navigation)/)',
  ],
  moduleNameMapper: {
    // Bundled organ models resolve to an asset id at runtime; any number works in tests.
    '\\.glb$': '<rootDir>/__mocks__/glbAsset.js',
    // Tests never read the real OpenAI key (scripts/write-tutor-config.cjs).
    'config\\.generated$': '<rootDir>/__mocks__/tutorConfig.js',
  },
  setupFiles: ['react-native-gesture-handler/jestSetup'],
};
