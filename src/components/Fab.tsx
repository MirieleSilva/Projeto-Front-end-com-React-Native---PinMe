import React from 'react';
import styled from 'styled-components/native';
import { TouchableOpacityProps } from 'react-native';
import { theme } from '../theme';

const Wrap = styled.TouchableOpacity`
  position: absolute;
  right: ${theme.spacing(2)}px;
  bottom: ${theme.spacing(2)}px;
  background: ${theme.colors.primary};
  width: 56px; height: 56px;
  border-radius: 28px;
  align-items: center; justify-content: center;
  elevation: 5;
`;

const Plus = styled.Text`
  color: white;
  font-size: 28px;
  font-weight: bold;
  margin-top: -2px;
`;

export default function Fab(props: TouchableOpacityProps) {
  return (
    <Wrap activeOpacity={0.8} {...props}>
      <Plus>+</Plus>
    </Wrap>
  );
}
