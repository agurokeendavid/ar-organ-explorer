// Only Reanimated's worklets plugin is applied, including to react-native-filament's sources.
// Applying react-native-worklets-core/plugin to Filament instead was tried and crashes the
// scene at runtime ("FilamentBuffer has already been manually released"). The single-plugin
// setup is verified on device for M6. See docs/decisions.md before changing this.
module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: ['react-native-worklets/plugin'],
};
