export type Pokemon = {
    id: number;
    name: string;
    number: number;
    weight: number;
    height: number;
    health: number;
    url: string;
};

export type CreatePokemonPayload = Omit<Pokemon, "id">;
