/**
 * Manual Jest mock for react-native-filament. The real package needs its native
 * JSI module, which doesn't exist under Jest. Scene components render nothing and
 * the model stays in its "loading" state.
 */
const React = require('react');

const Passthrough = ({ children }) => React.createElement(React.Fragment, null, children);
const Null = () => null;

module.exports = {
  FilamentScene: Passthrough,
  FilamentView: Passthrough,
  Camera: Null,
  DefaultLight: Null,
  ModelRenderer: Null,
  Model: Null,
  useModel: () => ({ state: 'loading' }),
  useFilamentContext: () => ({
    transformManager: {},
    nameComponentManager: { getEntityName: () => undefined },
    view: { pickEntity: async () => null },
  }),
};
