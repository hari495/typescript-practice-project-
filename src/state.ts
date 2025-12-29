import { type Interface, createInterface } from "node:readline";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";
import { commandMap } from "./command_map.js";
import { commandMapB } from "./command_mapb.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js"
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

export type CLICommand = {
  name: string,
  description: string,
  callback: (state: State, ...args:string[]) => Promise<void>,
};

export type State = {
  rl:Interface,
  commands: CLICommand[],
  api:PokeAPI,
  nextLocationsURL:string | null,
  prevLocationsURL:string | null,
  pokedex: Record<string,Pokemon>
}

export function initState():State{
  return {
    rl:createInterface({
        input:process.stdin,
        output:process.stdout,
        prompt:"Pokedex > "
    }),
      commands:[{
        name: "exit",
        description: "Exits the pokedex",
        callback: (state:State)=> commandExit(state),
      },

      {
          name: "help",
          description: "Displays a help message",
          callback: (state: State) => commandHelp(state.commands),
    },

    {
      name: "map",
      description: "Displays first 20 locations. if called again, displays next 20",
      callback: (state: State) => commandMap(state)
    },

    {
      name: "mapb",
      description: "Displays first 20 locations. if called again, displays previous 20",
      callback: (state: State) => commandMapB(state)

    },

    {
      name: "explore",
      description: "explore pokemon at a given area",
      callback: (state: State, ...args:string[])=>commandExplore(state,...args)
    },

    {
      name:"catch",
      description: "catch new pokemon",
      callback: (state: State, ...args:string[])=>commandCatch(state,...args)
    },

    {
      name:"inspect",
      description:"inspect pokemon if in pokedex",
      callback: (state: State, ...args:string[])=>commandInspect(state,...args)
    },

    {
      name:"pokedex",
      description:"look at all pokemon on pokedex",
      callback: (state:State)=>commandPokedex(state)
    }

  ],
   api: new PokeAPI(),
   nextLocationsURL:null,
   prevLocationsURL:null,
   pokedex: {}
  }
}
