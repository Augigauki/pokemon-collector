import { CSSProperties, ReactNode } from 'react';
import styles from './wrappers.module.css';

interface Args {
	children: ReactNode;
	style?: CSSProperties;
	className?: string;
}

/**
 * A wrapper component that provides consistent margins and padding for components that span the page width. Also centers the content at wider screen sizes, and allows for custom styling and additional class names to be passed in for further customization.
 *
 * @param children - The content to be wrapped by the PageWrapper.
 * @param style - Optional inline styles to be applied to the wrapper.
 * @param className - Optional additional CSS class name to be added to the wrapper for customization.
 * 
 * @remarks
 * Stops the content from growing horizontally at 1906px content width, at 1920px breakpoint.
 */

const PageWrapper = ({ children, style, className }: Args) => {
	return (
		<div
			style={style}
			className={`${styles.pageWrapper} ${className ?? ''}`}
		>
			{children}
		</div>
	);
};

export default PageWrapper;
