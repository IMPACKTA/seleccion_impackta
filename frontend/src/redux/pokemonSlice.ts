import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getHeaviestPokemons } from "../api/pokemonApi";
import type { Pokemon } from "../types/pokemon";

type PokemonState = {
    items: Pokemon[];
    status: "idle" | "loading" | "succeeded" | "failed";
    error?: string;
};

const initialState: PokemonState = {
    items: [],
    status: "idle",
};

export const fetchHeaviestPokemons = createAsyncThunk<Pokemon[]>(
    "pokemon/fetchHeaviestPokemons",
    async () => getHeaviestPokemons()
);

const pokemonSlice = createSlice({
    name: "pokemon",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchHeaviestPokemons.pending, (state) => {
                state.status = "loading";
                state.error = undefined;
            })
            .addCase(fetchHeaviestPokemons.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.items = action.payload;
            })
            .addCase(fetchHeaviestPokemons.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message;
            });
    },
});

export default pokemonSlice.reducer;

