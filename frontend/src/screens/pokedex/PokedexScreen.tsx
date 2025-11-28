
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createPokemonThunk, fetchHeaviestPokemons } from "../../redux/pokemonSlice";
import type { AppDispatch, RootState } from "../../redux/store";
import PokedexScreenWrapper from "./pokedexScreen.style";
import PokemonCard from "../../components/PokemonCard";
import PokemonFormModal from "../../components/PokemonFormModal";
import type { CreatePokemonPayload } from "../../types/pokemon";

const PokedexScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, listStatus, listError, createStatus, createError } =
    useSelector((state: RootState) => state.pokemon);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (listStatus === "idle") {
      void dispatch(fetchHeaviestPokemons());
    }
  }, [listStatus, dispatch]);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const handleCreatePokemon = async (values: CreatePokemonPayload) => {
    try {
      await dispatch(createPokemonThunk(values)).unwrap();
      alert("¡Pokémon creado correctamente!");
      setIsModalOpen(false);
      void dispatch(fetchHeaviestPokemons());
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "No se pudo crear el Pokémon";
      alert(message);
    }
  };

  return (
    <PokedexScreenWrapper>
      <div className="actions_container">
        <img
          src="/assets/images/add_btn.png"
          className="action_img"
          alt="Añadir nuevo Pokémon"
          onClick={handleOpenModal}
        />
      </div>

      <div className="title_section">
        <h2>Pokédex de Impackta</h2>
      </div>

      <div className="pokedex_container">
        {listStatus === "loading" && (
          <p className="feedback">Cargando los 25 Pokémon más pesados…</p>
        )}
        {listStatus === "failed" && (
          <p className="feedback error">
            Ups, no se pudieron cargar los Pokémon: {listError}
          </p>
        )}
        {listStatus === "succeeded" && (
          <ul className="pokemon_list">
            {items.map((pokemon) => (
              <PokemonCard key={pokemon.id} pokemon={pokemon} />
            ))}
          </ul>
        )}
      </div>

      <PokemonFormModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleCreatePokemon}
        isSubmitting={createStatus === "loading"}
        error={createError}
      />
    </PokedexScreenWrapper>
  );
};

export default PokedexScreen;