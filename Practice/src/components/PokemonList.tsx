import { useState } from "react";
import {
  useGetAllPokemonsQuery,
  useLazyGetPokemonDetailsQuery,
} from "../redux/pokeApiSlice";
import PokemonDetails from "./PokemonDetails";

export default function PokemonList() {
  const { data, error, isLoading } = useGetAllPokemonsQuery();
  const [trigger, result] = useLazyGetPokemonDetailsQuery();
  const [showDetails, setShowDetails] = useState<boolean>(false);
  const [pokemonName, setPokemonName] = useState<string | null>(null);

  //   console.log(useGetAllPokemonsQuery())
  console.log({result})

  const getPokemonId = (url: string) => {
    const parts = url.split("/").filter(Boolean); // Split by '/' and remove empty strings
    return parts[parts.length - 1]; // Get the last part (the ID)
  };

  const pokemonDetails = (name: string) => {
    setPokemonName(name);
    trigger(name);
    setShowDetails(true);
  };

  const handleBack = () => {
    setShowDetails(false);
  };

  if (showDetails && result.data && !result.isFetching) {
    return <PokemonDetails data={result} onBack={handleBack} />;
  }

  if (pokemonName && result.isFetching) {
    return <div>Loading {pokemonName}...</div>;
  }

  return (
    <>
      {isLoading ? (
        <h1>Loading....</h1>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#e7dbdb", textAlign: "left" }}>
              <th style={cellStyle}>Name</th>
              <th style={cellStyle}>Image</th>
            </tr>
          </thead>
          <tbody>
            {data?.results.map((pokemon) => {
              const id = getPokemonId(pokemon.url);
              const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

              return (
                <tr
                  key={pokemon.name}
                  style={{ borderBottom: "1px solid #ddd" }}
                >
                  <td
                    style={cellStyle}
                    onClick={() => pokemonDetails(pokemon.name)}
                  >
                    {pokemon.name}
                  </td>
                  <td style={cellStyle}>
                    <img
                      src={imageUrl}
                      alt={pokemon.name}
                      style={{ width: "50px", height: "50px" }}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </>
  );
}

const cellStyle = {
  padding: "12px",
  border: "1px solid #ddd",
  cursor: "pointer",
};
