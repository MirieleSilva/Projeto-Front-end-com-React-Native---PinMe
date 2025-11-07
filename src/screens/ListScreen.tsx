import React from 'react';
import { FlatList } from 'react-native';
import { usePlaces } from '../context/PlacesContext';
import PlaceItem from '../components/PlaceItem';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  Map: undefined;
  ManagePlace: { id?: string; lat?: number; lng?: number };
  List: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'List'>;

export default function ListScreen({ navigation }: Props) {
  const { places } = usePlaces();
  return (
    <FlatList
      data={places}
      keyExtractor={i => i.id}
      renderItem={({item}) => (
        <PlaceItem
          place={item}
          onPress={() => navigation.navigate('ManagePlace', { id: item.id })}
        />
      )}
    />
  );
}
