import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack'; // Importa o Stack
import TabRoutes from './components/TabRoutes.js';

const Stack = createStackNavigator(); // Cria o Stack

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="HomeTabs" component={TabRoutes} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}