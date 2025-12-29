export async function commandExplore(state, ...args) {
    const area = args[0];
    console.log(`Exploring ${area}...`);
    console.log("Found Pokemon:");
    const data = await state.api.fetchLocation(area);
    for (let item of data.pokemon_encounters) {
        console.log(` - ${item.pokemon.name}`);
    }
}
