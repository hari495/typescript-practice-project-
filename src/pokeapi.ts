import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  #cache

  constructor() {this.#cache = new Cache(1000)}

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const newUrl = pageURL? pageURL:`${PokeAPI.baseURL}/location-area`;
    const cache=this.#cache.get<ShallowLocations>(newUrl);
    if(cache){
        return cache
    }
    const response = await fetch(newUrl,{
        method:"GET"
    })
    const data=await response.json()
    this.#cache.add(newUrl, data)

    return data
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const newUrl = PokeAPI.baseURL+`/location-area/${locationName}`
    const cache=this.#cache.get<Location>(newUrl);
    if(cache){
        return cache
    }
    const response = await fetch(newUrl,{
        method:"GET"
    })
    const data=await response.json()
    this.#cache.add(newUrl, data)

    return data
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon>{
    const newUrl=PokeAPI.baseURL+`/pokemon/${pokemonName}`
    const cache = this.#cache.get<Pokemon>(newUrl);

    if(cache){
        return cache
    }
    const response = await fetch(newUrl,{
        method:"GET"
    })
    const data=await response.json()
    this.#cache.add(newUrl,data)
    return data
  }
}

export type ShallowLocations = {
  count:number,
  next:string | null,
  previous:string|null,
  results:
  {name:string,
    url:string}[]

};

export type Location = {
    encounter_method_rates:[],
    game_index:number,
    id:number,
    location:{
        url:string,
        name:string,
    },
    names:string,
    pokemon_encounters:{
        pokemon:
            {name:string,url:string},
            version_details:[]}[]
};

export type Pokemon = {
    name:string,
    base_experience:number,
    stats: stat[]
    types: pokemontT[]
}
type stat = {
    base_stat:number,
    effort:number,
    stat:{
        name:string,
        url:string
    }
}

type pokemontT = {
      slot: number,
      type: {
        name: string,
        url: string
      }
    }
