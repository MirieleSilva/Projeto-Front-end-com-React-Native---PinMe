import React from 'react';
import styled from 'styled-components/native';
import { Place } from '../types/place';
import { theme } from '../theme';
import { TouchableOpacity } from 'react-native';

const Row = styled(TouchableOpacity)`
  padding: ${theme.spacing(2)}px;
  border-bottom-width: 1px;
  border-bottom-color: #eee;
  flex-direction: row;
  align-items: center;
  gap: ${theme.spacing(2)}px;
`;

const Dot = styled.View<{color: string}>`
  width: 16px; height: 16px; border-radius: 8px;
  background: ${({color})=>color};
`;

const Title = styled.Text`
  font-weight: 600;
  color: ${theme.colors.text};
`;

const Sub = styled.Text`
  color: ${theme.colors.muted};
`;

export default function PlaceItem({ place, onPress }:{
  place: Place; onPress?: ()=>void;
}) {
  return (
    <Row onPress={onPress}>
      <Dot color={place.color}/>
      <Title>{place.name}</Title>
      <Sub>  Lat: {place.latitude.toFixed(5)}  Lng: {place.longitude.toFixed(5)}</Sub>
    </Row>
  );
}
