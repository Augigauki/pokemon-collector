'use client';

import { Suspense } from 'react';
import styles from './Discovery.module.css';
import PokemonSkeleton from '@/app/(components)/Functional/Skeletons/PokemonSkeleton/PokemonSkeleton';
import Spinner from '@/app/(components)/Functional/Loading/Spinner/Spinner';
import Collection from '../Collection/Collection';
import Exploration from '../Exploration/Exploration';
import { PokemonType } from '@/app/(utils)/types/pokemonTypes';
import useLocalStorage from '@/app/(hooks)/useLocalStorage';

interface Args {
	pokemonPromise: Promise<PokemonType>;
}

const Discovery = ({ pokemonPromise }: Args) => {
	const [collection, setCollection] = useLocalStorage('collection', []);

	return (
		<div className={styles.section}>
			<div className={styles.content}>
				<h2>Explore and catch!</h2>
				<div className={styles.pokemonWrapper}>
					<Suspense fallback={<PokemonSkeleton type='exploration' />}>
						<Exploration
							pokemonPromise={pokemonPromise}
							collection={collection}
							setCollection={setCollection}
						/>
					</Suspense>
				</div>
			</div>
			<div className={styles.content}>
				<h2>Collection</h2>
				<Suspense fallback={<Spinner />}>
					<Collection
						collection={collection}
						setCollection={setCollection}
					/>
				</Suspense>
			</div>
		</div>
	);
};

export default Discovery;
