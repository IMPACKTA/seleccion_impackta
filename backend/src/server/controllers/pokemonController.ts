import { Request, Response } from "express";
import Pokemon from "../database/models/pokemon";

const getHeaviestPokemons = async (req: Request, res: Response) => {
  try {
    const pokemons = await Pokemon.findAll({
      order: [["weight", "DESC"]],
      limit: 25,
      attributes: ["id", "name", "weight", "height", "number", "health", "url"],
    });

    res.json({ pokemons });
  } catch (error) {
    console.error("Error fetching pokemons", error);
    res.status(500).json({ message: "Unable to fetch pokemons" });
  }
};

export { getHeaviestPokemons };

