import React, { useEffect, useState } from 'react';
import { Alert, PermissionsAndroid, Platform } from 'react-native';
import MapView, { Marker, Region, MapPressEvent } from 'react-native-maps';
import styled from 'styled-components/native';
import Geolocation from 'react-native-geolocation-service';
import Fab from '../components/Fab';
import { usePlaces } from '../context/PlacesContext';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  Map: undefined;
  ManagePlace: { id?: string; lat?: number; lng?: number };
  List: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'Map'>;

const Wrap = styled.View` flex: 1; `;

export default function MapScreen({ navigation }: Props) {
  const { places } = usePlaces();

  const [region, setRegion] = useState<Region>({
    latitude: -15.793889,
    longitude: -47.882778,
    latitudeDelta: 0.015,
    longitudeDelta: 0.015,
  });

  const [picked, setPicked] = useState<{ latitude: number; longitude: number } | null>(null);

  useEffect(() => {
    (async () => {
      try {
        if (Platform.OS === 'android') {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
          );
          if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
            Alert.alert('Permissão negada', 'Sem acesso à sua localização.');
            return;
          }
        }
        Geolocation.getCurrentPosition(
          (pos) => {
            setRegion((r) => ({
              ...r,
              latitude: pos.coords.latitude,
              longitude: pos.coords.longitude,
              latitudeDelta: 0.015,
              longitudeDelta: 0.015,
            }));
          },
          (err) => {
            Alert.alert('Localização', 'Não foi possível obter sua posição.');
            console.log(err);
          },
          { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
        );
      } catch {
        Alert.alert('Erro', 'Falha ao solicitar localização.');
      }
    })();
  }, []);

  const handleMapPress = (e: MapPressEvent) => {
    const { latitude, longitude } = e.nativeEvent.coordinate;
    setPicked({ latitude, longitude });
  };

  const handleFab = () => {
    const target = picked ?? { latitude: region.latitude, longitude: region.longitude };
    navigation.navigate('ManagePlace', { lat: target.latitude, lng: target.longitude });
  };

  return (
    <Wrap>
      <MapView
        style={{ flex: 1 }}
        region={region}
        onRegionChangeComplete={setRegion}
        onPress={handleMapPress}
      >
        {picked && (
          <Marker
            coordinate={picked}
            title="Local selecionado"
            description={`${picked.latitude.toFixed(5)}, ${picked.longitude.toFixed(5)}`}
          />
        )}
        {places.map((p) => (
          <Marker
            key={p.id}
            coordinate={{ latitude: p.latitude, longitude: p.longitude }}
            pinColor={p.color}
            title={p.name}
            onPress={() => navigation.navigate('ManagePlace', { id: p.id })}
          />
        ))}
      </MapView>

      <Fab onPress={handleFab} />
    </Wrap>
  );
}

