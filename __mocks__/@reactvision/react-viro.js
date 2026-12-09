// Jest stand-in for ViroReact: it needs native AR modules. The AR screen loads it lazily, and
// tests cover the pure AR logic in src/features/ar instead.
const React = require('react');

const Stub = ({ children }) => React.createElement(React.Fragment, null, children ?? null);
const names = [
  'Viro3DObject',
  'ViroAmbientLight',
  'ViroARImageMarker',
  'ViroARScene',
  'ViroARSceneNavigator',
  'ViroNode',
  'ViroQuad',
  'ViroSpotLight',
];

module.exports = {
  ...Object.fromEntries(names.map(n => [n, Stub])),
  ViroARTrackingTargets: { createTargets: jest.fn() },
  ViroTelemetry: { setEnabled: jest.fn(), isEnabled: () => false },
  isARSupportedOnDevice: jest.fn(() => Promise.reject(new Error('UNSUPPORTED'))),
};
