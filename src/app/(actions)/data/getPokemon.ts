import { PokemonType } from '@/app/(utils)/types/pokemonTypes';

export const getPokemonCount = async (): Promise<number> => {
	const response = await fetch(`https://pokeapi.co/api/v2/pokedex/national`, {
		method: 'GET',
	});

	if (!response.ok) {
		throw new Error('Failed to fetch Pokémon count');
	}

	const data = await response.json();
	const count = data.pokemon_entries.length;
	return count;
};

export const getPokemonById = async (id: number): Promise<PokemonType> => {
	const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, {
		method: 'GET',
	});

	if (!response.ok) {
		throw new Error('Failed to fetch Pokémon data by ID: ' + id);
	}

	const data = await response.json();
	const isShiny = Math.random() < 0.01; // 1% chance for shiny when testing
	const pokemon: PokemonType = {
		id: data.id,
		name: data.name,
		types: data.types.map((type: { type: { name: string; url: string } }) => {
			return { name: type.type.name };
		}),
		shiny: isShiny,
		spriteUrl: isShiny ? data.sprites.front_shiny : data.sprites.front_default,
	};
	return pokemon;
};

export const getRandomPokemon = async (): Promise<PokemonType> => {
	const count = await getPokemonCount();
	const randomId = Math.floor(Math.random() * count) + 1; // IDs start at 1
	return getPokemonById(randomId);
};
