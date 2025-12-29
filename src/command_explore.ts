import { Location } from "./pokeapi.js";
import { State } from "./state.js";

export async function commandExplore(state:State, ...args:string[]){
    const area = args[0]
    console.log(`Exploring ${area}...`)
    console.log("Found Pokemon:")
    const data = await state.api.fetchLocation(area)
    for(let item of data.pokemon_encounters){
        console.log(` - ${item.pokemon.name}`)
    }
}
