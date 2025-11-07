import React, { useMemo, useState } from 'react';
import { Alert, TextInput, View, Button, ScrollView } from 'react-native';
import styled from 'styled-components/native';
import { usePlaces } from '../context/PlacesContext';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  Map: undefined;
  ManagePlace: { id?: string; lat?: number; lng?: number };
  List: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'ManagePlace'>;

const Field = styled.TextInput`
  border: 1px solid #ddd;
  padding: 12px; border-radius: 10px; margin: 8px 16px;
`;

const Label = styled.Text`
  margin: 8px 16px 0;
  font-weight: 600;
`;

export default function ManagePlaceScreen({ route, navigation }: Props) {
  const { id, lat, lng } = route.params ?? {};
  const { places, addPlace, removePlace, updatePlace } = usePlaces();
  const editing = !!id;
  const current = useMemo(() => places.find(p => p.id === id), [id, places]);

  const [name, setName] = useState(current?.name ?? '');
  const [latitude, setLatitude] = useState(String(current?.latitude ?? lat ?? ''));
  const [longitude, setLongitude] = useState(String(current?.longitude ?? lng ?? ''));
  const [color, setColor] = useState(current?.color ?? '#FF0000');

  function onSave() {
    const latNum = Number(latitude);
    const lngNum = Number(longitude);
    if (!name || isNaN(latNum) || isNaN(lngNum)) {
      Alert.alert('Atenção', 'Preencha nome, latitude e longitude válidos.');
      return;
    }
    const payload = { name, latitude: latNum, longitude: lngNum, color };
    editing ? updatePlace(id!, payload) : addPlace(payload);
    navigation.popToTop();
  }

  function onDelete() {
    Alert.alert('Remover', 'Deseja remover esta localização?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Remover', style: 'destructive', onPress: () => {
        removePlace(id!); navigation.popToTop();
      } }
    ]);
  }

  return (
    <ScrollView keyboardShouldPersistTaps="handled">
      <Label>Nome da localização</Label>
      <Field placeholder="Ex: Parque das Araras" value={name} onChangeText={setName} />

      <Label>Latitude</Label>
      <Field keyboardType="numeric" placeholder="Ex: -8.76077"
        value={latitude} onChangeText={setLatitude} />

      <Label>Longitude</Label>
      <Field keyboardType="numeric" placeholder="Ex: -63.90389"
        value={longitude} onChangeText={setLongitude} />

      <Label>Cor do marcador (Ex: #FF0000)</Label>
      <Field placeholder="#FF0000" autoCapitalize="none"
        value={color} onChangeText={setColor} />

      <View style={{ margin: 16, gap: 12 }}>
        <Button title="Salvar" onPress={onSave} />
        {editing && <Button title="Remover" color="#c62828" onPress={onDelete} />}
      </View>
    </ScrollView>
  );
}
