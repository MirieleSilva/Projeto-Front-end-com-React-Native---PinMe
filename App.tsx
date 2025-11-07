import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MapScreen from './src/screens/MapScreen';
import ListScreen from './src/screens/ListScreen';
import ManagePlaceScreen from './src/screens/ManagePlaceScreen';
import { PlacesProvider } from './src/context/PlacesContext';
import { Pressable, Text } from 'react-native';

export type RootStackParamList = {
  Map: undefined;
  ManagePlace: { id?: string; lat?: number; lng?: number };
  List: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <PlacesProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="Map"
            component={MapScreen}
            options={({ navigation }) => ({
              title: 'PinMe',
              headerTitleStyle: {
                color: 'orange',
                fontWeight: 'bold',
                fontSize: 20,
              },
              headerRight: () => (
                <Pressable onPress={()=>navigation.navigate('List')}>
                  <Text style={{ color: '#F04E37', fontWeight: '700' }}>Lista</Text>
                </Pressable>
              )
            })}
          />
          <Stack.Screen name="ManagePlace" component={ManagePlaceScreen} options={{ title: 'Localização' }} />
          <Stack.Screen name="List" component={ListScreen} options={{ title: 'Todas as localizações' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </PlacesProvider>
  );
}
