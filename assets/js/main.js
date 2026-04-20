const listaPokemons = document.getElementById('pokemons');
const loadMoreButton = document.getElementById('loadMoreButton');
const maxRecords = 151
const limit = 10;
let offset = 0;

function convertPokemonTypesToHtml(pokemonTypes) {
    return pokemonTypes.map((type) => `<li class="type  ${type}">${type}</li>`).join('');
}

function convertPokemomToHtml(pokemon) {
    return `<li class="pokemon ${pokemon.type}">
                <span class="number">#${pokemon.number}</span>
                <span class="name">${pokemon.name}</span>
                <div class="detail">
                    <ol class="types">
                        ${convertPokemonTypesToHtml(pokemon.types)}
                    </ol>
                    <img src="${pokemon.photo}" alt="${pokemon.name}" class="image">
                </div>
            </li>`;
}

function loadPokemonItens(offset, limit) {
    pokeApi.getPokemons(offset, limit)
        .then((results = []) => listaPokemons.innerHTML += results.map((convertPokemomToHtml)).join(''))
        .catch(error => console.error(error))
}

loadMoreButton.addEventListener('click', function () {
    offset += limit;

    const qtdRecord = offset + limit;
    if (qtdRecord >= maxRecords) {
        const newLimit = maxRecords - offset
        loadPokemonItens(offset, newLimit);
        loadMoreButton.parentElement.removeChild(loadMoreButton)
        return;
    }

    loadPokemonItens(offset, limit);
});

document.addEventListener('DOMContentLoaded', function () {
    loadPokemonItens(offset, limit);
})