import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { createPokemon, getHeaviestPokemons } from "../api/pokemonApi";
import type { CreatePokemonPayload, Pokemon } from "../types/pokemon";

type Status = "idle" | "loading" | "succeeded" | "failed";

type PokemonState = {
    items: Pokemon[];
    listStatus: Status;
    listError?: string;
    createStatus: Status;
    createError?: string;
};

const initialState: PokemonState = {
    items: [],
    listStatus: "idle",
    createStatus: "idle",
};

export const fetchHeaviestPokemons = createAsyncThunk<Pokemon[]>(
    "pokemon/fetchHeaviestPokemons",
    async () => getHeaviestPokemons()
);

export const createPokemonThunk = createAsyncThunk<
    Pokemon,
    CreatePokemonPayload
>("pokemon/createPokemon", async (payload) => createPokemon(payload));

const pokemonSlice = createSlice({
    name: "pokemon",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchHeaviestPokemons.pending, (state) => {
                state.listStatus = "loading";
                state.listError = undefined;
            })
            .addCase(fetchHeaviestPokemons.fulfilled, (state, action) => {
                state.listStatus = "succeeded";
                state.items = action.payload;
            })
            .addCase(fetchHeaviestPokemons.rejected, (state, action) => {
                state.listStatus = "failed";
                state.listError = action.error.message;
            })
            .addCase(createPokemonThunk.pending, (state) => {
                state.createStatus = "loading";
                state.createError = undefined;
            })
            .addCase(createPokemonThunk.fulfilled, (state, action) => {
                state.createStatus = "succeeded";
                const updated = [action.payload, ...state.items]
                    .sort((a, b) => b.weight - a.weight)
                    .slice(0, 25);
                state.items = updated;
            })
            .addCase(createPokemonThunk.rejected, (state, action) => {
                state.createStatus = "failed";
                state.createError = action.error.message;
            });
    },
});

export default pokemonSlice.reducer;