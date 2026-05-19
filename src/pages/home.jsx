import { useState, useMemo } from "react"
import { useFetch } from "../hooks/useFetch"
import { getPokemons } from "../services/api"

export function Home() {
  const { data: pokemons, loading } = useFetch(getPokemons)

  const [search, setSearch] = useState("")

  const filtered = useMemo(() => {
    return pokemons.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    )
  }, [pokemons, search])

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center mb-4">
        Catálogo Pokémon
      </h1>

      <input
        className="border p-2 w-full mb-4"
        placeholder="Buscar Pokémon..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <p>Carregando...</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {filtered.map((pokemon) => (
            <div key={pokemon.id} className="bg-white p-3 rounded shadow">
              <img src={pokemon.sprites.front_default} />
              <p className="text-center capitalize font-bold">
                {pokemon.name}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}