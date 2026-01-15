import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

type PokemonItem = {
  name: string;
  url: string;
};

type Pokemon = {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonItem[];
};

export const pokemonApi = createApi({
  reducerPath: "pokemonApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://pokeapi.co/api/v2/" }),

  endpoints: (builder) => ({
    getAllPokemons: builder.query<Pokemon, void>({
      // <type of api data, type of argument passed to query>
      query: () => `pokemon/`,
    }),

    getPokemonDetails: builder.query<any, string>({
      query: (name) => `pokemon/${name}/`,
    }),
  }),
});

export const {
  useGetAllPokemonsQuery,
  useGetPokemonDetailsQuery,
  useLazyGetAllPokemonsQuery,
  useLazyGetPokemonDetailsQuery,
} = pokemonApi;
