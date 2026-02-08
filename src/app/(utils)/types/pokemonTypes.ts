export interface PokemonType {
	id: number;
	name: string;
	types: PokemonTypeType[];
	spriteUrl: string;
    shiny: boolean;
}

export interface PokemonTypeType {
	name: PokemonTypesType;
}

export type PokemonTypesType =
	| 'bug'
	| 'dark'
	| 'dragon'
	| 'electric'
	| 'fairy'
	| 'fighting'
	| 'fire'
	| 'flying'
	| 'ghost'
	| 'grass'
	| 'ground'
	| 'ice'
	| 'normal'
	| 'poison'
	| 'psychic'
	| 'rock'
	| 'steel'
	| 'water';
