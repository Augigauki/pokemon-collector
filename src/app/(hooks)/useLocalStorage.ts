'use client';

import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import canUseDOM from '../(utils)/canUseDOM';
import { PokemonType } from '../(utils)/types/pokemonTypes';

const useLocalStorage = (
	key: string,
	initialValue: PokemonType[],
): [PokemonType[], Dispatch<SetStateAction<PokemonType[]>>] => {
	const [storedValue, setStoredValue] = useState<PokemonType[]>(initialValue);

	//flagging first load to avoid unnecessary localStorage access on initial render
	const [isFirstLoad, setIsFirstLoad] = useState(true);
	useEffect(() => {
		if (isFirstLoad) {
			const item = canUseDOM ? window.localStorage.getItem(key) : null;
			item && setStoredValue(JSON.parse(item));
			setIsFirstLoad(false); // Set to false after initial load
		}
	}, [key, isFirstLoad]);

	useEffect(() => {
		if (isFirstLoad) return; // Skip writing to localStorage on initial load
		try {
			if (canUseDOM) {
				window.localStorage.setItem(key, JSON.stringify(storedValue));
			}
		} catch (error) {
			console.error(`Error setting localStorage key "${key}":`, error);
		}
	}, [key, storedValue, isFirstLoad]);

	return [storedValue, setStoredValue] as const;
};

export default useLocalStorage;
