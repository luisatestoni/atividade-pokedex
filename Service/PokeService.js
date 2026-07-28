const API = 'https://pokeapi.co/api/v2';

function pegarNumero(url) {
  var partes = url.split('/');
  return partes[partes.length - 2];
}

export async function buscarPokemon(nomeOuNumero) {
  try {
    var resposta = await fetch(
      API + '/pokemon/' + nomeOuNumero.toLowerCase()
    );

    if (resposta.ok == false) {
      return null;
    }

    var dados = await resposta.json();

    return {
      id: dados.id,
      nome: dados.name,
      imagem: dados.sprites.front_default,
      tipos: dados.types.map(function (item) {
        return item.type.name;
      }),
    };
  } catch (erro) {
    return null;
  }
}

export async function buscarPokemonsPorTemporada(inicio, quantidade) {
  var resposta = await fetch(
    API + '/pokemon?offset=' + inicio + '&limit=' + quantidade
  );

  var dados = await resposta.json();
  var lista = [];

  for (var i = 0; i < dados.results.length; i++) {
    var pokemon = dados.results[i];
    var numero = pegarNumero(pokemon.url);

    lista.push({
      nome: pokemon.name,
      imagem:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/' +
        numero +
        '.png',
      tipos: ['pokemon'],
    });
  }

  return lista;
}

export async function buscarPokemonsPorTipo(tipo) {
  var resposta = await fetch(API + '/type/' + tipo);
  var dados = await resposta.json();
  var lista = [];

  var pokemons = dados.pokemon;

  for (var i = 0; i < pokemons.length; i++) {
    var item = pokemons[i].pokemon;
    var numero = pegarNumero(item.url);

    lista.push({
      nome: item.name,
      imagem:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/' +
        numero +
        '.png',
      tipos: [tipo],
    });
  }

  return lista;
}