'use client';

import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import canUseDOM from '../(utils)/canUseDOM';
import { PokemonType } from '../(utils)/types/pokemonTypes';

const useLocalStorage = (
	key: string,
	initialValue: PokemonType[],
): [PokemonType[], Dispatch<SetStateAction<PokemonType[]>>] => {
	const [storedValue, setStoredValue] = useState<PokemonType[]>(() => {
		if (!canUseDOM) return initialValue;
		const item = window.localStorage.getItem(key);
		return item ? JSON.parse(item) : initialValue;
	});

	useEffect(() => {
		try {
			if (canUseDOM) {
				window.localStorage.setItem(key, JSON.stringify(storedValue));
			}
		} catch (error) {
			console.error(`Error setting localStorage key "${key}":`, error);
		}
	}, [key, storedValue]);

	return [storedValue, setStoredValue] as const;
};

export default useLocalStorage;
