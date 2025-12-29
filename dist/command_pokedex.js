export async function commandPokedex(state) {
    console.log("Your Pokedex:");
    for (let key in state.pokedex) {
        console.log(` - ${key}`);
    }
}
