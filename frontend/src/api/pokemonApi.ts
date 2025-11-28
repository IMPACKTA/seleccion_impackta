const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:7768";

export const getHeaviestPokemons = async () => {
  const response = await fetch(`${API_BASE_URL}/pokemons/heaviest`);
  if (!response.ok) {
    throw new Error("Failed to fetch pokemons");
  }
  const data = await response.json();
  return data.pokemons ?? [];
};

