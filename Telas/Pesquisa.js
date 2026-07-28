import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import CardPokemon from '../components/CardPokemon';
import { buscarPokemon } from '../Service/PokeService';

export default function Pesquisa() {
  const [nome, setNome] = useState('');
  const [numero, setNumero] = useState('');
  const [pokemon, setPokemon] = useState(null);

  async function pesquisarPorNome() {
    if (nome == '') {
      Alert.alert('Atenção', 'Digite o nome do pokemon');
      return;
    }

    var resultado = await buscarPokemon(nome);

    if (resultado == null) {
      Alert.alert('Erro', 'Pokemon não encontrado');
      return;
    }

    setPokemon(resultado);
  }

  async function pesquisarPorNumero() {
    if (numero == '') {
      Alert.alert('Atenção', 'Digite o número do pokemon');
      return;
    }

    var resultado = await buscarPokemon(numero);

    if (resultado == null) {
      Alert.alert('Erro', 'Pokemon não encontrado');
      return;
    }

    setPokemon(resultado);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Pesquisar Pokémon</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o nome"
        value={nome}
        onChangeText={setNome}
      />

      <Pressable style={styles.botao} onPress={pesquisarPorNome}>
        <Text style={styles.textoBotao}>Pesquisar por nome</Text>
      </Pressable>

      <TextInput
        style={styles.input}
        placeholder="Digite o número"
        value={numero}
        onChangeText={setNumero}
        keyboardType="numeric"
      />

      <Pressable style={styles.botao} onPress={pesquisarPorNumero}>
        <Text style={styles.textoBotao}>Pesquisar por número</Text>
      </Pressable>

      {pokemon != null && <CardPokemon pokemon={pokemon} />}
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
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#e3350d',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  botao: {
    backgroundColor: '#e3350d',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 16,
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});