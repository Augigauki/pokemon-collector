import styles from './Badge.module.css';

interface Args {
	color: string;
	children: React.ReactNode;
	type?: 'regular' | 'type';
}

const Badge = ({ color, children, type = 'regular' }: Args) => {
	return (
		<div
			className={`${styles.badge} ${type === 'type' ? styles.type : ''}`}
			style={{ backgroundColor: color }}
		>
			{children}
		</div>
	);
};

export default Badge;
