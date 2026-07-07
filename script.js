const pokeContainer = document.querySelector("#pokeContainer");
const pokemonCount = 150;
const colors = {
    fire: '#FDDFDF',
    grass: '#DEFDE0',
    electric: '#FCF7DE',
    water: '#DEF3FD',
    ground: '#f4e7da',
    rock: '#d5d5d4',
    fairy: '#fceaff',
    poison: '#98d7a5',
    bug: '#f8d5a3',
    dragon: '#97b3e6',
    psychic: '#eaeda1',
    flying: '#F5F5F5',
    fighting: '#E6E0D4',
    normal: '#F5F5F5'
};

const mainTypes = Object.keys(colors);

const fetchPokemons = async () => {
    const requests = [...Array(pokemonCount).keys()].map((index) => getPokemon(index + 1));
    const results = await Promise.allSettled(requests);

    results.forEach((result) => {
        if (result.status === 'fulfilled' && result.value) {
            createPokemonCard(result.value);
        }
    });
};

const getPokemon = async (id) => {
    const url = `https://pokeapi.co/api/v2/pokemon/${id}`;

    try {
        const resp = await fetch(url);
        if (!resp.ok) throw new Error(`Falha ao buscar Pokémon ${id}`);

        return await resp.json();
    } catch (error) {
        console.error(error);
        return null;
    }
};

const createPokemonCard = (pokemon) => {
    const card = document.createElement('div');
    card.classList.add('pokemon');

    const name = pokemon.name[0].toUpperCase() + pokemon.name.slice(1);
    const formattedId = pokemon.id.toString().padStart(3, '0');

    const pokemonTypes = pokemon.types.map((type) => type.type.name);
    const type = mainTypes.find((type) => pokemonTypes.includes(type)) || pokemonTypes[0];
    const color = colors[type] || '#eee';

    card.style.backgroundColor = color;

    const pokemonInnerHTML = `
        <div class="imgContainer">
            <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png" alt="${name}">
        </div>
        <div class="info">
            <span class="number">#${formattedId}</span>
            <h3 class="name">${name}</h3>
            <small class="type">Tipo: <span>${type}</span></small>
        </div>
    `;

    card.innerHTML = pokemonInnerHTML;
    pokeContainer.appendChild(card);
};

fetchPokemons();