import React from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

export type IconProps = {
  name: string;
  size?: number;
  color: string;
};

export function Icon({ name, size = 24, color }: IconProps) {
  return <MaterialIcons name={name} size={size} color={color} />;
}
