const pokemonList = document.getElementById('pokemonList')

const maxRecords = 151

function convertPokemonToLi(pokemon) {
    return `
        <li class="pokemon ${pokemon.type}" data-types="${pokemon.types.join(' ')}">
            <span class="number">#${pokemon.number}</span>
            <span class="name">${pokemon.name}</span>

            <div class="detail">
                <ol class="types">
                    ${pokemon.types.map((type) => `<li class="type ${type}">${type}</li>`).join('')}
                </ol>

                <img src="${pokemon.photo}"
                     alt="${pokemon.name}">
            </div>
        </li>
    `
}

function loadPokemonItens(offset, limit) {
    pokeApi.getPokemons(offset, limit).then((pokemons = []) => {
        const newHtml = pokemons.map(convertPokemonToLi).join('')
        pokemonList.innerHTML += newHtml
    })
}

loadPokemonItens(0, maxRecords)

const filterButtons = document.querySelectorAll('.filters button')

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const filter = button.dataset.filter
        const pokemons = document.querySelectorAll('.pokemon')

        pokemons.forEach((pokemon) => {
            const types = pokemon.dataset.types.split(' ')
            if (filter === 'all' || types.includes(filter)) {
                pokemon.style.display = ''
            } else {
                pokemon.style.display = 'none'
            }
        })
    })
})