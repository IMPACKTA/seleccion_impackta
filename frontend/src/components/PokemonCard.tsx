import PokemonCardWrapper from "./PokemonCard.style";
import type { Pokemon } from "../types/pokemon";

type PokemonCardProps = {
    pokemon: Pokemon;
};

const PokemonCard = ({ pokemon }: PokemonCardProps) => {
    return (
        <PokemonCardWrapper className="pokemon_card">
            <img src={pokemon.url} alt={pokemon.name} />
            <div>
                <p>
                    #{pokemon.number}
                </p>
                <h3>
                    {pokemon.name}
                </h3>
                <p>Peso: {pokemon.weight}</p>
                <p>Altura: {pokemon.height}</p>
                <p>Salud: {pokemon.health}</p>
            </div>
        </PokemonCardWrapper>
    );
};

export default PokemonCard;

