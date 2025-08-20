import React from "react";
import PokemonCard from "./PokemonCard";

const pokemons = [
  {
    name: "Pikachu",
    image: "https://img.pokemondb.net/artwork/pikachu.jpg",
    types: ["Electric"],
  },
  {
    name: "Charmander",
    image: "https://img.pokemondb.net/artwork/charmander.jpg",
    types: ["Fire"],
  },
  {
    name: "Bulbasaur",
    image: "https://img.pokemondb.net/artwork/bulbasaur.jpg",
    types: ["Grass", "Poison"],
  },
  {
    name: "Squirtle",
    image: "https://img.pokemondb.net/artwork/squirtle.jpg",
    types: ["Water"],
  },
  {
    name: "Eevee",
    image: "https://img.pokemondb.net/artwork/eevee.jpg",
    types: ["Normal"],
  },
  {
    name: "Snorlax",
    image: "https://img.pokemondb.net/artwork/snorlax.jpg",
    types: ["Normal"],
  },
  {
    name: "Jigglypuff",
    image: "https://img.pokemondb.net/artwork/jigglypuff.jpg",
    types: ["Normal", "Fairy"],
  },
  {
    name: "Mewtwo",
    image: "https://img.pokemondb.net/artwork/mewtwo.jpg",
    types: ["Psychic"],
  },
  {
    name: "Gengar",
    image: "https://img.pokemondb.net/artwork/gengar.jpg",
    types: ["Ghost", "Poison"],
  },
  {
    name: "Lucario",
    image: "https://img.pokemondb.net/artwork/lucario.jpg",
    types: ["Fighting", "Steel"],
  },
  {
    name: "Dragonite",
    image: "https://img.pokemondb.net/artwork/dragonite.jpg",
    types: ["Dragon", "Flying"],
  },
  {
    name: "Alakazam",
    image: "https://img.pokemondb.net/artwork/alakazam.jpg",
    types: ["Psychic"],
  },
];
const PokeGallery = () => {
  return (
    <div className="gallery">
      {pokemons.map((poke, index) => (
        <PokemonCard
          key={index}
          name={poke.name}
          image={poke.image}
          types={poke.types}
        />
      ))}
    </div>
  );
};

export default PokeGallery;
