export function cleanInput(input) {
    const arr = input.trim().toLowerCase().split(" ");
    const trimmed = [];
    for (let word of arr) {
        if (word) {
            trimmed.push(word);
        }
    }
    return trimmed;
}
export async function startREPL(state) {
    state.rl.prompt();
    state.rl.on("line", async (input) => {
        const arr = cleanInput(input);
        if (arr.length === 0) {
            state.rl.prompt();
            return;
        }
        const commandName = arr[0];
        const cmd = state.commands.find((c) => c.name === commandName);
        if (!cmd) {
            console.log("Unknown command");
            state.rl.prompt();
            return;
        }
        try {
            await cmd.callback(state, ...arr.slice(1));
        }
        catch (err) {
            const message = err instanceof Error ? err.message : String(err);
            console.log(`Error: ${message}`);
        }
        state.rl.prompt();
    });
}
