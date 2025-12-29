var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _PokeAPI_cache;
import { Cache } from "./pokecache.js";
export class PokeAPI {
    constructor() {
        _PokeAPI_cache.set(this, void 0);
        __classPrivateFieldSet(this, _PokeAPI_cache, new Cache(1000), "f");
    }
    async fetchLocations(pageURL) {
        const newUrl = pageURL ? pageURL : `${PokeAPI.baseURL}/location-area`;
        const cache = __classPrivateFieldGet(this, _PokeAPI_cache, "f").get(newUrl);
        if (cache) {
            return cache;
        }
        const response = await fetch(newUrl, {
            method: "GET"
        });
        const data = await response.json();
        __classPrivateFieldGet(this, _PokeAPI_cache, "f").add(newUrl, data);
        return data;
    }
    async fetchLocation(locationName) {
        const newUrl = PokeAPI.baseURL + `/location-area/${locationName}`;
        const cache = __classPrivateFieldGet(this, _PokeAPI_cache, "f").get(newUrl);
        if (cache) {
            return cache;
        }
        const response = await fetch(newUrl, {
            method: "GET"
        });
        const data = await response.json();
        __classPrivateFieldGet(this, _PokeAPI_cache, "f").add(newUrl, data);
        return data;
    }
    async fetchPokemon(pokemonName) {
        const newUrl = PokeAPI.baseURL + `/pokemon/${pokemonName}`;
        const cache = __classPrivateFieldGet(this, _PokeAPI_cache, "f").get(newUrl);
        if (cache) {
            return cache;
        }
        const response = await fetch(newUrl, {
            method: "GET"
        });
        const data = await response.json();
        __classPrivateFieldGet(this, _PokeAPI_cache, "f").add(newUrl, data);
        return data;
    }
}
_PokeAPI_cache = new WeakMap();
PokeAPI.baseURL = "https://pokeapi.co/api/v2";
