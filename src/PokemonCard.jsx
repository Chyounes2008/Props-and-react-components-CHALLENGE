import React from "react";

const PokemonCard = ({ name, image, types }) => {
  return (
    <div className="card">
      <img src={image} alt={name || "pokemon"} />
      <h2>{name || "Unknown Pokémon"}</h2>
      <p>{types?.join(", ") || "Unknown type"}</p>
    </div>
  );
};

export default PokemonCard;
