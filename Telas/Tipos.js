import { createDrawerNavigator } from '@react-navigation/drawer';
import ListarPokemons from '../components/ListarPokemons.js';

const Drawer = createDrawerNavigator();

export default function Tipos() {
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
      <Drawer.Screen name="Normal">
        {() => (
          <ListarPokemons
            titulo="Pokémons Normais"
            modo="tipo"
            tipoPokemon="normal"
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Lutador">
        {() => (
          <ListarPokemons
            titulo="Pokémons Lutadores"
            modo="tipo"
            tipoPokemon="fighting"
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Voador">
        {() => (
          <ListarPokemons
            titulo="Pokémons Voadores"
            modo="tipo"
            tipoPokemon="flying"
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Venenoso">
        {() => (
          <ListarPokemons
            titulo="Pokémons Venenosos"
            modo="tipo"
            tipoPokemon="poison"
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Terra">
        {() => (
          <ListarPokemons
            titulo="Pokémons de Terra"
            modo="tipo"
            tipoPokemon="ground"
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Pedra">
        {() => (
          <ListarPokemons
            titulo="Pokémons de Pedra"
            modo="tipo"
            tipoPokemon="rock"
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Inseto">
        {() => (
          <ListarPokemons
            titulo="Pokémons Insetos"
            modo="tipo"
            tipoPokemon="bug"
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Fantasma">
        {() => (
          <ListarPokemons
            titulo="Pokémons Fantasmas"
            modo="tipo"
            tipoPokemon="ghost"
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Aço">
        {() => (
          <ListarPokemons
            titulo="Pokémons de Aço"
            modo="tipo"
            tipoPokemon="steel"
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Fogo">
        {() => (
          <ListarPokemons
            titulo="Pokémons de Fogo"
            modo="tipo"
            tipoPokemon="fire"
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Água">
        {() => (
          <ListarPokemons
            titulo="Pokémons de Água"
            modo="tipo"
            tipoPokemon="water"
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Grama">
        {() => (
          <ListarPokemons
            titulo="Pokémons de Grama"
            modo="tipo"
            tipoPokemon="grass"
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Elétrico">
        {() => (
          <ListarPokemons
            titulo="Pokémons Elétricos"
            modo="tipo"
            tipoPokemon="electric"
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Psíquico">
        {() => (
          <ListarPokemons
            titulo="Pokémons Psíquicos"
            modo="tipo"
            tipoPokemon="psychic"
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Gelo">
        {() => (
          <ListarPokemons
            titulo="Pokémons de Gelo"
            modo="tipo"
            tipoPokemon="ice"
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Dragão">
        {() => (
          <ListarPokemons
            titulo="Pokémons Dragões"
            modo="tipo"
            tipoPokemon="dragon"
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Sombrio">
        {() => (
          <ListarPokemons
            titulo="Pokémons Sombrios"
            modo="tipo"
            tipoPokemon="dark"
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="Fada">
        {() => (
          <ListarPokemons
            titulo="Pokémons Fada"
            modo="tipo"
            tipoPokemon="fairy"
          />
        )}
      </Drawer.Screen>
    </Drawer.Navigator>
  );
}