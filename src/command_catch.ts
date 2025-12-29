import { State } from "./state.js";

export async function commandCatch(state:State, ...args: string[]){
    const pokemonName=args[0];
    console.log(`Throwing a Pokeball at ${pokemonName}...`)

    const data = await state.api.fetchPokemon(pokemonName)
    const base_xp=data.base_experience;
    const userChance=Math.random();

    const threshold=1-(base_xp/700);
    
    if (threshold>=userChance){
        console.log(`${pokemonName} was caught!`)
        state.pokedex[data.name]=data
        return
    }
    console.log(`${pokemonName} escaped!`)
}