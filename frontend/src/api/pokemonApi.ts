import type { CreatePokemonPayload, Pokemon } from "../types/pokemon";

const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL ?? "http://localhost:7768";

export const getHeaviestPokemons = async (): Promise<Pokemon[]> => {
    const response = await fetch(`${API_BASE_URL}/pokemons/heaviest`);
    if (!response.ok) {
        throw new Error("Failed to fetch pokemons");
    }
    const data = await response.json();
    return data.pokemons ?? [];
};

export const createPokemon = async (
    payload: CreatePokemonPayload
): Promise<Pokemon> => {
    const response = await fetch(`${API_BASE_URL}/pokemons`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw new Error(errorBody?.message ?? "Failed to create pokemon");
    }

    const data = await response.json();
    return data.pokemon;
};

