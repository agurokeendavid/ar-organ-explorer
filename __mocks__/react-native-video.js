// react-native-video needs its native player; tests only render the component.
const React = require('react');
const { View } = require('react-native');

const Video = React.forwardRef((props, ref) =>
  React.createElement(View, { ...props, ref, testID: props.testID ?? 'video' }),
);
Video.displayName = 'Video';

module.exports = { __esModule: true, default: Video };
