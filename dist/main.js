// repl.js actually refers to repl.ts
import { startREPL } from "./repl.js";
import { initState } from "./state.js";
async function main() {
    const state = initState();
    try {
        await startREPL(state);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        console.log(`error: ${message}`);
    }
}
main();
