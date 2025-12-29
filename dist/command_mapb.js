export async function commandMapB(state) {
    const obj = await state.api.fetchLocations(state.prevLocationsURL ?? undefined);
    for (let loc of obj.results) {
        console.log(loc.name);
    }
    state.prevLocationsURL = obj.previous;
    state.prevLocationsURL = obj.previous;
}
