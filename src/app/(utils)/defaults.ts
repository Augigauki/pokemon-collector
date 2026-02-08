/* This file contains helpful default objects for use when developing locally */

import { PokemonType } from './types/pokemonTypes';

export const defaultPokemon: PokemonType = {
	id: 1,
	name: 'bulbasaur',
	spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/shiny/1.gif',
	types: [
		{
			name: 'grass',
		},
	],
    shiny: true,
};
