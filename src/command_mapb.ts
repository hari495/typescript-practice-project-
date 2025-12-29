import { ShallowLocations } from "./pokeapi.js";
import { State } from "./state.js";

export async function commandMapB(state: State){
    const obj:ShallowLocations = await state.api.fetchLocations(state.prevLocationsURL?? undefined);

    for(let loc of obj.results){
        console.log(loc.name)
    }

    state.prevLocationsURL=obj.previous;
    state.prevLocationsURL=obj.previous;
}