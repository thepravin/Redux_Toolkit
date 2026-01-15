import { useGetAllPokemonsQuery } from "../redux/pokeApiSlice";

export default function PokemonList() {
  const { data, error, isLoading } = useGetAllPokemonsQuery();

  console.log(useGetAllPokemonsQuery())
  
  const getPokemonId = (url: string) => {
    const parts = url.split("/").filter(Boolean); // Split by '/' and remove empty strings
    return parts[parts.length - 1]; // Get the last part (the ID)
  };

  return (
    <>
      {isLoading ? (
        <h1>Loading....</h1>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#f2f2f2", textAlign: "left" }}>
              <th style={cellStyle}>Name</th>
              <th style={cellStyle}>Image</th>
            </tr>
          </thead>
          <tbody>
            {data?.results.map((pokemon) => {
              const id = getPokemonId(pokemon.url);
              const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

              return (
                <tr key={pokemon.name} style={{ borderBottom: "1px solid #ddd" }}>
                  <td style={cellStyle}>{pokemon.name}</td>
                  <td style={cellStyle}>
                    <img 
                        src={imageUrl} 
                        alt={pokemon.name} 
                        style={{ width: '50px', height: '50px' }}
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
};