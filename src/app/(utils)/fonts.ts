import localFont from 'next/font/local';

/* Loading custom local fonts, set them as CSS variables for easy use across the application via CSS */
export const clashGrotesk = localFont({
	src: '../../../public/fonts/ClashGrotesk-Variable.woff2',
	display: 'swap',
	variable: '--body-font',
});

export const pally = localFont({
	src: '../../../public/fonts/Pally-Variable.woff2',
	display: 'swap',
	variable: '--display-font',
});

export const monaspaceNeonVar = localFont({
	src: '../../../public/fonts/MonaspaceNeonVar.ttf',
	display: 'swap',
	variable: '--monospace-font',
});

export const pokemonGen3BattleFont = localFont({
    src: '../../../public/fonts/pokemon-gen3-battle.woff2',
    display: 'swap',
    variable: '--pokemon-font',
})
