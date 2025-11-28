import express from "express";
import { createPokemon, getHeaviestPokemons } from "../controllers/pokemonController";

const pokemonRoutes = express.Router();

pokemonRoutes.get("/pokemons/heaviest", getHeaviestPokemons);
pokemonRoutes.post("/pokemons", createPokemon);

export default pokemonRoutes;

