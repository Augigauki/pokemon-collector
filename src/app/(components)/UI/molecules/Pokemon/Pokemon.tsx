import { PokemonType } from '@/app/(utils)/types/pokemonTypes';
import styles from './Pokemon.module.css';
import Image from 'next/image';
import Badge from '../../atoms/Badge/Badge';
import { SparklesSvg } from '@/app/(components)/UI/atoms/Icons/SparklesSvg';
import { PokeballSvg } from '../../atoms/Icons/PokeballSvg';

interface Args {
	species: PokemonType;
	type: 'collection' | 'exploration';
	collected?: boolean;
}

const formatName = (name: string): string => {
	return name
		.replaceAll('-', ' ')
		.split(' ')
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(' ');
};

const Pokemon = ({ species, type, collected }: Args) => {
	const { id, name, types, spriteUrl, shiny } = species;
	const formattedName = formatName(name);
	return (
		<div
			className={`${styles.pokemon} ${type === 'collection' ? styles.collection : styles.exploration}`}
			style={{ borderColor: `var(--${types[0].name})` }}
		>
			<div className={styles.top}>
				{shiny && type === 'exploration' && (
					<div className={styles.shiny}>
						<SparklesSvg />
					</div>
				)}
				{type === 'exploration' && (
					<div className={`${styles.pokeballContainer} ${!collected ? styles.uncollected : ''}`}>
						<PokeballSvg />
					</div>
				)}

				{/* Pad the ID with leading zeros to ensure it is 4 digits to match Pokedéx style */}
				<p className={styles.id}>{String(id).padStart(4, '0')}</p>
			</div>
			<div className={styles.middle}>
				{shiny && type === 'collection' && (
					<div className={styles.shiny}>
						<SparklesSvg />
					</div>
				)}
				<Image
					src={spriteUrl}
					unoptimized
					alt={name}
					width={96}
					height={96}
					className={styles.sprite}
				/>
				<h3>{formattedName}</h3>
			</div>
			<div className={styles.bottom}>
				<div className={`${styles.types} ${type === 'collection' ? styles.collection : ''}`}>
					{types.map((type, i) => (
						<Badge
							type={'type'}
							key={`${type.name}-${i}`}
							color={`var(--${type.name})`}
						>
							{type.name}
						</Badge>
					))}
				</div>
			</div>
		</div>
	);
};

export default Pokemon;
