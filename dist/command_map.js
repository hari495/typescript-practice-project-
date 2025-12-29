export async function commandMap(state) {
    const obj = await state.api.fetchLocations(state.nextLocationsURL ?? undefined);
    for (let loc of obj.results) {
        console.log(loc.name);
    }
    state.nextLocationsURL = obj.next;
    state.prevLocationsURL = obj.previous;
}
