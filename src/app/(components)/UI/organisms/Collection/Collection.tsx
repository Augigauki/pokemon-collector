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


const sortCollection = (collection: PokemonType[]) => {
    return collection.sort((a, b) => a.id - b.id);
}

const Collection = ({ collection, setCollection }: Args) => {

	useEffect(() => {
		const storedCollection = collection;
        if (!storedCollection || storedCollection.length === 0) return; // No collection to sort
        const sortedCollection = sortCollection(storedCollection);
		setCollection(sortedCollection);
	}, []);

	return (
		<div className={styles.wrapper}>
			{collection && collection.length > 0 ? (
				<div className={styles.collection}>
					{collection.map((pokemon: PokemonType, i: number) => (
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
			{collection && collection.length > 0 && (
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
