import { Suspense } from 'react';
import PageWrapper from './(components)/Functional/Wrappers/PageWrapper';
import styles from './Page.module.css';
import Exploration from './(components)/UI/organisms/Exploration/Exploration';
import { getRandomPokemon } from './(actions)/data/getPokemon';
import Spinner from './(components)/Functional/Loading/Spinner/Spinner';
import Collection from './(components)/UI/organisms/Collection/Collection';
import PokemonSkeleton from './(components)/Functional/Skeletons/PokemonSkeleton/PokemonSkeleton';
import Discovery from './(components)/UI/organisms/Discovery/Discovery';

const Page = ({}) => {
	const pokemonPromise = getRandomPokemon();

	return (
		<PageWrapper>
			<div className={styles.page}>
				<div className={styles.hero}>
					<h1>
						Welcome to <span style={{ color: 'var(--orange)' }}>Pokémon</span> Collector!
					</h1>
					<p>Discover and collect your favorite Pokémon with ease. Start your adventure now!</p>
				</div>
				<Discovery pokemonPromise={pokemonPromise} />
			</div>
		</PageWrapper>
	);
};

export default Page;
