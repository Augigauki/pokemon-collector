'use client';

import styles from './Collection.module.css';
import Pokemon from '../../molecules/Pokemon/Pokemon';
import { useEffect } from 'react';
import Button from '../../atoms/Button/Button';
import { PokemonType } from '@/app/(utils)/types/pokemonTypes';
import useLocalStorage from '@/app/(hooks)/useLocalStorage';

interface Args {
    collection: PokemonType[];
    setCollection: (collection: PokemonType[]) => void;
}

const Collection = ({ collection, setCollection }: Args) => {
	const sortedCollection = [...collection].toSorted((a, b) => a.id - b.id);
	

	return (
		<div className={styles.wrapper}>
			{sortedCollection && sortedCollection.length > 0 ? (
				<div className={styles.collection}>
					{sortedCollection.map((pokemon: PokemonType, i: number) => (
						<Pokemon
							key={`${pokemon.id}-${i}`}
							species={pokemon}
							type={'collection'}
						/>
					))}
				</div>
			) : (
				<p>Your collection is empty. Start catching Pokémon to see them here!</p>
			)}
			{sortedCollection && sortedCollection.length > 0 && (
				<Button
					onClick={() => {
						setCollection([]);
					}}
                    kind={'secondary'}
				>
					Clear Collection
				</Button>
			)}
		</div>
	);
};

export default Collection;
