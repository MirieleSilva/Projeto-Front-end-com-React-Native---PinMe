import AsyncStorage from '@react-native-async-storage/async-storage';
import { Place } from '../types/place';

const KEY = '@PLACES_V1';

export async function loadPlaces(): Promise<Place[]> {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) as Place[] : [];
}

export async function savePlaces(places: Place[]): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(places));
}
