'use client';

import { ReactNode, ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css';

type Args = {
	onClick?: () => void;
	children: ReactNode;
    kind?: 'primary' | 'secondary';
} & ButtonHTMLAttributes<HTMLButtonElement>;

const Button = ({ onClick, children, disabled, kind = 'primary' }: Args) => {
	return (
		<button
			className={`${styles.button} ${disabled ? styles.disabled : ''} ${kind === 'secondary' ? styles.secondary : ''}`}
			disabled={disabled}
			onClick={disabled ? undefined : onClick}
		>
			{children}
		</button>
	);
};

export default Button;
