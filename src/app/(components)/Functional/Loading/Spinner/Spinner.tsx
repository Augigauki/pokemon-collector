import { PokeballSvg } from '@/app/(components)/UI/atoms/Icons/PokeballSvg';
import styles from './Spinner.module.css';
import { CSSProperties } from 'react';

interface Args {
	style?: CSSProperties;
}

const Spinner = ({ style }: Args) => {
	return (
		<div style={style} className={styles.container}>
			<div className={styles.spinner}>
				<PokeballSvg />
			</div>
			<p>A Pokémon is on its way...</p>
		</div>
	);
};

export default Spinner;
