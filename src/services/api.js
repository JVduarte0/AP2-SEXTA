const BASE_URL = "https://pokeapi.co/api/v2"

export async function getPokemons() {
  const response = await fetch(`${BASE_URL}/pokemon?limit=20`)
  const data = await response.json()

  const detailed = await Promise.all(
    data.results.map(async (pokemon) => {
      const res = await fetch(pokemon.url)
      return res.json()
    })
  )

  return detailed
}