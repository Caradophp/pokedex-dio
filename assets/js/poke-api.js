const pokeApi = {}

function convertPokeApiDetailToPokemon(pokeDetail) {
    const pokemon = new Pokemon();
    pokemon.number = pokeDetail.id;
    pokemon.name = pokeDetail.name;
    pokemon.types = pokeDetail.types.map((typeSlot) => typeSlot.type.name);
    pokemon.type = pokemon.types[0];
    pokemon.photo = pokeDetail.sprites.other.dream_world.front_default;
    return pokemon;
}

pokeApi.getPokemonDetail = (pokemon) => {
    return fetch(pokemon.url).then((response) => response.json()).then(convertPokeApiDetailToPokemon);
};

pokeApi.getPokemons= function (offset = 0, limit = 12) {
    return fetch(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`)
            .then(response => response.json())
            .then(data => data.results)
            .then((pokemons) => pokemons.map(pokeApi.getPokemonDetail))
            .then(detailsRequest => Promise.all(detailsRequest))
            .catch(error => console.error(error))
}
