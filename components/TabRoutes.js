import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';


import Pesquisa from '../Telas/Pesquisa.js';
import Temporadas from '../Telas/Temporadas.js';
import Tipos from '../Telas/Tipos.js';

const Tab = createBottomTabNavigator();

export default function TabRoutes() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: route.name == 'Pesquisa',
        headerStyle: {
          backgroundColor: '#e3350d',
        },
        headerTintColor: '#fff',
        tabBarActiveTintColor: '#e3350d',
        tabBarInactiveTintColor: '#777',
      })}
    >
      <Tab.Screen name="Pesquisa" component={Pesquisa} />
      <Tab.Screen name="Temporadas" component={Temporadas} />
      <Tab.Screen name="Tipos" component={Tipos} />
    </Tab.Navigator>
  );
}