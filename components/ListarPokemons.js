import { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';

import CardPokemon from './CardPokemon.js';
import {
  buscarPokemonsPorTemporada,
  buscarPokemonsPorTipo,
} from '../Service/PokeService.js';

export default function ListarPokemons(props) {
  const [pokemons, setPokemons] = useState([]);
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    carregarPokemons();
  }, []);

  async function carregarPokemons() {
    setCarregando(true);

    var lista = [];

    if (props.modo == 'temporada') {
      lista = await buscarPokemonsPorTemporada(
        props.inicio,
        props.quantidade
      );
    }

    if (props.modo == 'tipo') {
      lista = await buscarPokemonsPorTipo(props.tipoPokemon);
    }

    setPokemons(lista);
    setCarregando(false);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{props.titulo}</Text>

      {carregando == true ? (
        <ActivityIndicator size="large" color="#e3350d" />
      ) : (
        <FlatList
          data={pokemons}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => {
            return <CardPokemon pokemon={item} />;
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    padding: 16,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e3350d',
    textAlign: 'center',
    marginBottom: 16,
  },
});