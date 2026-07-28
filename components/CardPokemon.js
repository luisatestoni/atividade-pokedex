import { View, Text, Image, StyleSheet } from 'react-native';

export default function CardPokemon({ pokemon }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: pokemon.imagem }} style={styles.imagem} />

      <View style={styles.info}>
        <Text style={styles.nome}>{pokemon.nome}</Text>

        <Text style={styles.tipo}>
          Tipo: {pokemon.tipos[0]} {pokemon.tipos[1] ? `/ ${pokemon.tipos[1]}` : ''}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginBottom: 12,
    padding: 12,
    borderRadius: 14,
    alignItems: 'center',
  },
  imagem: {
    width: 85,
    height: 85,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },

  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    textTransform: 'capitalize',
    color: '#333',
  },
  tipo: {
    marginTop: 4,
    color: '#555',
    textTransform: 'capitalize',
  },
});