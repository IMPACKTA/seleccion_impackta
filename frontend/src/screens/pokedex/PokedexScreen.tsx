
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchHeaviestPokemons } from "../../redux/pokemonSlice";
import type { AppDispatch, RootState } from "../../redux/store";
import PokedexScreenWrapper from "./pokedexScreen.style";
import PokemonCard from "../../components/PokemonCard";

const PokedexScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, status, error } = useSelector(
    (state: RootState) => state.pokemon
  );

  useEffect(() => {
    if (status === "idle") {
      void dispatch(fetchHeaviestPokemons());
    }
  }, [status, dispatch]);

  return (
    <PokedexScreenWrapper>
      <div className="actions_container">
        <img src="/assets/images/add_btn.png" className="action_img" />
      </div>

      <div className="title_section">
        <h2>Pokédex de Impackta</h2>
      </div>

      <div className="pokedex_container">
        {status === "loading" && (
          <p className="feedback">Cargando los 25 Pokémon más pesados…</p>
        )}
        {status === "failed" && (
          <p className="feedback error">
            Ups, no se pudieron cargar los Pokémon: {error}
          </p>
        )}
        {status === "succeeded" && (
          <div className="pokemon_list">
            {items.map((pokemon) => (
              <PokemonCard key={pokemon.id} pokemon={pokemon} />
            ))}
          </div>
        )}
      </div>
    </PokedexScreenWrapper>
  );
};

export default PokedexScreen;