export async function commandHelp(commands) {
    let str = `Welcome to the Pokedex!\nUsage:\n`;
    for (let command in commands) {
        const commandObj = commands[command];
        str += "\n";
        str += commandObj.name + ": " + commandObj.description;
    }
    console.log(str);
}
