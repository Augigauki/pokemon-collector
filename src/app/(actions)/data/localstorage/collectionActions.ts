import canUseDOM from "@/app/(utils)/canUseDOM"
import { PokemonType } from "@/app/(utils)/types/pokemonTypes";


export const addToCollection = (pokemon: PokemonType) => {
    if(canUseDOM){
        const collection = localStorage.getItem('collection');
        if(!collection){
            localStorage.setItem('collection', JSON.stringify([pokemon]));
            return;
        }
        let collectionArray: PokemonType[] = collection ? JSON.parse(collection) : [];
        // Check if the Pokémon is already in the collection to avoid duplicates
        if (!collectionArray.some((p) => p.id === pokemon.id)) {
            collectionArray.push(pokemon);
            localStorage.setItem('collection', JSON.stringify(collectionArray));
        }
    }
}

export const getCollection = (): PokemonType[] => {
    if(canUseDOM){
        const collection = localStorage.getItem('collection');
        let collectionArray: PokemonType[] = collection ? JSON.parse(collection) : [];
        return collectionArray;
    } else {
        console.warn('Attempted to access localStorage on the server. Returning empty collection.');
    }
    return [];
}

export const removeFromCollection = (pokemonId: number) => {
    if(canUseDOM){
        const collection = localStorage.getItem('collection');
        if(!collection) return;
        let collectionArray: PokemonType[] = JSON.parse(collection);
        collectionArray = collectionArray.filter((p) => p.id !== pokemonId);
        localStorage.setItem('collection', JSON.stringify(collectionArray));
    }
}

export const emptyCollection = () => {
    if(canUseDOM){
        localStorage.removeItem('collection');
    }
}