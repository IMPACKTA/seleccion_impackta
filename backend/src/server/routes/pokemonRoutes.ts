import express from "express";
import { getHeaviestPokemons } from "../controllers/pokemonController";

const pokemonRoutes = express.Router();

pokemonRoutes.get("/pokemons/heaviest", getHeaviestPokemons);

export default pokemonRoutes;

