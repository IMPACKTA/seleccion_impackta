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

const createPokemon = async (req: Request, res: Response) => {
    const { name, number, weight, height, health, url } = req.body ?? {};

    if (
        !name ||
        number === undefined ||
        weight === undefined ||
        height === undefined ||
        health === undefined ||
        !url
    ) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const parsedNumber = Number(number);
    const parsedWeight = Number(weight);
    const parsedHeight = Number(height);
    const parsedHealth = Number(health);

    const hasInvalidNumber = [parsedNumber, parsedWeight, parsedHeight, parsedHealth].some(
        (value) => Number.isNaN(value) || value < 0
    );

    if (hasInvalidNumber) {
        return res.status(400).json({ message: "Numeric fields must be valid positive numbers" });
    }

    try {
        const pokemon = await Pokemon.create({
            name: name.toLowerCase(),
            number: parsedNumber,
            weight: parsedWeight,
            height: parsedHeight,
            health: parsedHealth,
            url,
        });

        res.status(201).json({ pokemon });
    } catch (error) {
        console.error("Error creating pokemon", error);
        res.status(500).json({ message: "Unable to create pokemon" });
    }
};

export { getHeaviestPokemons, createPokemon };

