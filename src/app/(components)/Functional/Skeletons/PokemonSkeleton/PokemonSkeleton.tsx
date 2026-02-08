import styles from '../../../UI/molecules/Pokemon/Pokemon.module.css';
import Image from 'next/image';
import BadgeSkeleton from '../BadgeSkeleton/BadgeSkeleton';
import Spinner from '../../Loading/Spinner/Spinner';

interface Args {
	type: 'collection' | 'exploration';
}

const PokemonSkeleton = ({ type }: Args) => {
	return (
		<div
			className={`${styles.pokemon} ${type === 'collection' ? styles.collection : styles.exploration}`}
			style={{ borderColor: `var(--disabled)` }}
		>
			<div className={styles.top}>
				<p className={styles.id}>{String(0).padStart(4, '0')}</p>
			</div>
			<div className={styles.middle}>
				<div
					style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: 164, height: 164 }}
				>
					<Spinner />
				</div>
				<h3 style={{ fontStyle: 'italic', opacity: 0.5 }}>{'Name'}</h3>
			</div>
			<div className={styles.bottom}>
				<div className={styles.types}>
					<BadgeSkeleton type='type' />
				</div>
			</div>
		</div>
	);
};

export default PokemonSkeleton;
