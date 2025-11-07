import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Alert } from 'react-native';
import { Place } from '../types/place';
import { loadPlaces, savePlaces } from '../utils/storage';

type PlacesContextType = {
  places: Place[];
  addPlace: (p: Omit<Place, 'id'>) => void;
  updatePlace: (id: string, p: Omit<Place, 'id'>) => void;
  removePlace: (id: string) => void;
};

const PlacesContext = createContext<PlacesContextType | null>(null);

export function PlacesProvider({ children }: { children: ReactNode }) {
  const [places, setPlaces] = useState<Place[]>([]);

  useEffect(() => {
    (async () => setPlaces(await loadPlaces()))();
  }, []);

  useEffect(() => {
    savePlaces(places).catch(() => Alert.alert('Erro', 'Falha ao salvar dados'));
  }, [places]);

  function addPlace(p: Omit<Place, 'id'>) {
    const id = Date.now().toString();
    setPlaces(prev => [...prev, { ...p, id }]);
  }

  function updatePlace(id: string, p: Omit<Place, 'id'>) {
    setPlaces(prev => prev.map(it => it.id === id ? { ...p, id } : it));
  }

  function removePlace(id: string) {
    setPlaces(prev => prev.filter(it => it.id !== id));
  }

  return (
    <PlacesContext.Provider value={{ places, addPlace, updatePlace, removePlace }}>
      {children}
    </PlacesContext.Provider>
  );
}

export function usePlaces() {
  const ctx = useContext(PlacesContext);
  if (!ctx) throw new Error('usePlaces must be used within PlacesProvider');
  return ctx;
}
