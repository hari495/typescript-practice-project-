import { ShallowLocations } from "./pokeapi.js";
import { State } from "./state.js";


export async function commandMap(state:State){
    const obj: ShallowLocations= await state.api.fetchLocations(state.nextLocationsURL ?? undefined);
    for(let loc of obj.results){
        console.log(loc.name)
    }

    state.nextLocationsURL=obj.next;
    state.prevLocationsURL=obj.previous;
}