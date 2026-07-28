import { createDrawerNavigator } from '@react-navigation/drawer';
import ListarPokemons from '../components/ListarPokemons.js';

const Drawer = createDrawerNavigator();

export default function Temporadas() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#e3350d',
        },
        headerTintColor: '#fff',
        drawerActiveTintColor: '#e3350d',
        drawerLabelStyle: {
          fontSize: 16,
        },
      }}
    >
      <Drawer.Screen name="Kanto">
        {() => (
          <ListarPokemons
            titulo="Pokémons de Kanto"
            modo="temporada"
            inicio={0}
            quantidade={151}
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Johto">
        {() => (
          <ListarPokemons
            titulo="Pokémons de Johto"
            modo="temporada"
            inicio={151}
            quantidade={100}
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Hoenn">
        {() => (
          <ListarPokemons
            titulo="Pokémons de Hoenn"
            modo="temporada"
            inicio={251}
            quantidade={135}
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Sinnoh">
        {() => (
          <ListarPokemons
            titulo="Pokémons de Sinnoh"
            modo="temporada"
            inicio={386}
            quantidade={107}
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Unova">
        {() => (
          <ListarPokemons
            titulo="Pokémons de Unova"
            modo="temporada"
            inicio={493}
            quantidade={156}
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Kalos">
        {() => (
          <ListarPokemons
            titulo="Pokémons de Kalos"
            modo="temporada"
            inicio={649}
            quantidade={72}
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Alola">
        {() => (
          <ListarPokemons
            titulo="Pokémons de Alola"
            modo="temporada"
            inicio={721}
            quantidade={88}
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Galar">
        {() => (
          <ListarPokemons
            titulo="Pokémons de Galar"
            modo="temporada"
            inicio={809}
            quantidade={96}
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Paldea">
        {() => (
          <ListarPokemons
            titulo="Pokémons de Paldea"
            modo="temporada"
            inicio={905}
            quantidade={120}
          />
        )}
      </Drawer.Screen>
    </Drawer.Navigator>
  );
}