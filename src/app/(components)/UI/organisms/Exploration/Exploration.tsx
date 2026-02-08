'use client';

import { use, useEffect, useState } from 'react';
import styles from './Exploration.module.css';
import { PokemonType } from '@/app/(utils)/types/pokemonTypes';
import Pokemon from '../../molecules/Pokemon/Pokemon';
import Button from '../../atoms/Button/Button';
import { getRandomPokemon } from '@/app/(actions)/data/getPokemon';
import PokemonSkeleton from '@/app/(components)/Functional/Skeletons/PokemonSkeleton/PokemonSkeleton';

interface Args {
	pokemonPromise: Promise<PokemonType>;
	collection: PokemonType[];
	setCollection: (collection: PokemonType[]) => void;
}

const Exploration = ({ pokemonPromise, collection, setCollection }: Args) => {
	const [currentPokemon, setCurrentPokemon] = useState<PokemonType | null>(null);
	const [error, setError] = useState<string | null>(null);
	const pokemon = use(pokemonPromise);
	useEffect(() => {
		if (!currentPokemon) {
			setCurrentPokemon(pokemon);
		}
	}, []);

	const newPokemonHandler = () => {
		setCurrentPokemon(null); // Clear current Pokémon to show loading state
		setError(null); // Clear any previous errors
		const newPokemonPromise = getRandomPokemon();
		newPokemonPromise
			.then((newPokemon) => {
				setCurrentPokemon(newPokemon);
			})
			.catch((error) => {
				console.error('Error fetching new Pokémon:', error);
				setError('Failed to fetch new Pokémon. Please try again.');
			});
	};

	const savePokemonHandler = () => {
		if (!currentPokemon) return; // No Pokémon to save
		const newCollection = [...collection, currentPokemon];
		setCollection(newCollection); // Update local state with the new collection
	};
	const collected: boolean = currentPokemon
		? collection.some((pokemon: PokemonType) => pokemon.id === currentPokemon.id)
		: false;
	return (
		<div className={styles.wrapper}>
			{error && <div className={styles.error}>{error}</div>}
			{currentPokemon ? (
				<Pokemon
					species={currentPokemon}
					type={'exploration'}
					collected={collected}
				/>
			) : (
				<PokemonSkeleton type='exploration' />
			)}
			<div className={styles.actions}>
				<Button onClick={newPokemonHandler}>New Pokémon</Button>
				<Button
					onClick={savePokemonHandler}
					disabled={collected || error !== null}
				>
					{collected ? 'Catched' : 'Catch Pokémon'}
				</Button>
			</div>
		</div>
	);
};

export default Exploration;
