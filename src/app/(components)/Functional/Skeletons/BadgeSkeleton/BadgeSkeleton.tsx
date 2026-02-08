import styles from '../../../UI/atoms/Badge/Badge.module.css';

interface Args {
	type?: 'regular' | 'type';
}

const BadgeSkeleton = ({ type = 'regular' }: Args) => {
	return (
		<div
			className={`${styles.badge} ${type === 'type' ? styles.type : ''}`}
			style={{ backgroundColor: 'var(--grey)', minWidth: 60, opacity: 0.5 }}
		>
			&nbsp;
		</div>
	);
};

export default BadgeSkeleton;
