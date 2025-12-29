export async function commandInspect(state, ...args) {
    const pokemonName = args[0];
    const data = await state.api.fetchPokemon(pokemonName);
    if (!(pokemonName in state.pokedex)) {
        console.log("you have not caught that pokemon");
        return;
    }
    console.log(`Name: ${pokemonName}`);
    for (let stat of data.stats) {
        console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
    }
    console.log("Types:");
    for (let type of data.types) {
        console.log(`  - ${type.type.name}`);
    }
}
