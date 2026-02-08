import type { Metadata } from 'next';
import './reset.css';
import './globals.css';
import { clashGrotesk, monaspaceNeonVar, pally, pokemonGen3BattleFont } from './(utils)/fonts';

export const metadata: Metadata = {
	title: 'Pokémon Collector',
	description: 'Find and collect your favorite Pokémon!',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang='en'
			className={`${clashGrotesk.variable} ${pally.variable} ${monaspaceNeonVar.variable} ${pokemonGen3BattleFont.variable}`}
		>
			<body>{children}</body>
		</html>
	);
}
